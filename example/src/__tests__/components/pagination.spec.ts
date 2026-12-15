import { describe, expect, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import ElementPlus, { ElConfigProvider } from 'element-plus';
import en from 'element-plus/es/locale/lang/en';
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import { defineComponent, h, reactive } from 'vue';
import {
  CkPagination,
  getDefaultPaginationConfig,
  type PaginationConfig,
  type PaginationLayout,
} from 'ep-container-kit';

const global = { plugins: [ElementPlus] };

type MountOptions = {
  props?: Record<string, unknown>;
  config?: Partial<PaginationConfig>;
};

const mountPagination = (options: MountOptions = {}) => {
  const model = reactive(getDefaultPaginationConfig(options.config));

  const wrapper = mount(CkPagination, {
    props: {
      modelValue: model,
      'onUpdate:modelValue': (value: PaginationConfig) => {
        Object.assign(model, value);
      },
      ...options.props,
    },
    global,
  });

  return { wrapper, model };
};

describe('getDefaultPaginationConfig', () => {
  it('返回完整的默认配置', () => {
    expect(getDefaultPaginationConfig()).toEqual({
      currentPage: 1,
      pageSize: 10,
      total: 0,
      pageSizes: [10, 20, 50, 100, 200, 500],
      // loadMore 与 total 同时存在：二者按 stream 互斥生效
      layout: ['sizes', 'prev', 'pager', 'next', 'jumper', 'loadMore', 'total'],
    });
  });

  it('支持部分覆盖', () => {
    const config = getDefaultPaginationConfig({ pageSize: 20, total: 100 });

    expect(config.pageSize).toBe(20);
    expect(config.total).toBe(100);
    // 未覆盖的字段保持默认
    expect(config.currentPage).toBe(1);
  });

  it('每次返回新对象，避免多个调用方共享同一份配置', () => {
    const first = getDefaultPaginationConfig();
    const second = getDefaultPaginationConfig();

    expect(first).not.toBe(second);
    expect(first.pageSizes).not.toBe(second.pageSizes);
    expect(first.layout).not.toBe(second.layout);
  });
});

describe('CkPagination 非紧凑形态', () => {
  it('交给 el-pagination 渲染', () => {
    const { wrapper } = mountPagination();

    expect(wrapper.find('.el-pagination').exists()).toBe(true);
    expect(wrapper.find('.pagination-container--compact').exists()).toBe(false);
    expect(wrapper.find('.btn-prev').exists()).toBe(true);
    expect(wrapper.find('.el-pager').exists()).toBe(true);
  });

  it('stream 为 false 时 loadMore 片段被剔除', () => {
    const { wrapper } = mountPagination({
      config: { layout: ['prev', 'pager', 'loadMore'] },
    });

    expect(wrapper.find('.pagination-loadmore').exists()).toBe(false);
  });

  it('background 默认开启，不被 Boolean 的隐式缺省盖成 false', () => {
    const { wrapper } = mountPagination();

    expect(wrapper.find('.el-pagination').classes()).toContain('is-background');
  });

  it('调用方可显式关闭 background', () => {
    const { wrapper } = mountPagination({ props: { background: false } });

    expect(wrapper.find('.el-pagination').classes()).not.toContain(
      'is-background',
    );
  });

  it('stream 为 true 时 loadMore 落进 el-pagination 的 slot，并剔除翻页与计数', () => {
    const { wrapper } = mountPagination({
      props: { stream: true, loaded: 10 },
      config: {
        total: 100,
        layout: ['prev', 'pager', 'next', 'loadMore', 'total'],
      },
    });

    // loadMore 被翻译成 el-pagination 的 slot 片段
    expect(wrapper.find('.pagination-loadmore').exists()).toBe(true);
    // pager / prev / next / total 全部被剔除
    expect(wrapper.find('.el-pager').exists()).toBe(false);
    expect(wrapper.find('.btn-prev').exists()).toBe(false);
    expect(wrapper.find('.el-pagination__total').exists()).toBe(false);
  });
});

describe('CkPagination 紧凑形态', () => {
  it('由组件自身逐片段渲染，class 标记紧凑形态', () => {
    const { wrapper } = mountPagination({
      props: { compact: true },
      config: { layout: ['prev', 'pager', 'next'], total: 100 },
    });

    expect(wrapper.find('.pagination-container--compact').exists()).toBe(true);
    expect(wrapper.find('.pagination--prev').exists()).toBe(true);
    expect(wrapper.find('.pagination--next').exists()).toBe(true);
    expect(wrapper.find('.pagination--pager').text()).toBe('1');
  });

  it('紧凑形态不支持左右分栏，`->` 片段被剔除', () => {
    const { wrapper } = mountPagination({
      props: { compact: true },
      config: { layout: ['prev', '->', 'next'] },
    });

    // `->` 没有渲染成任何单元
    expect(wrapper.findAll('.pagination-item')).toHaveLength(2);
  });

  it('点击下一页更新 currentPage 并抛出 change', async () => {
    const { wrapper, model } = mountPagination({
      props: { compact: true },
      config: { layout: ['prev', 'pager', 'next'], total: 100, pageSize: 10 },
    });

    await wrapper.find('.pagination--next').trigger('click');
    await flushPromises();

    expect(model.currentPage).toBe(2);
    expect(wrapper.find('.pagination--pager').text()).toBe('2');

    const changeEvents = wrapper.emitted('change');
    expect(changeEvents).toHaveLength(1);
    expect(changeEvents?.[0]?.[0]).toMatchObject({ currentPage: 2 });
  });

  it('首页时上一页不可用', async () => {
    const { wrapper, model } = mountPagination({
      props: { compact: true },
      config: { layout: ['prev', 'next'], total: 100 },
    });

    await wrapper.find('.pagination--prev').trigger('click');
    await flushPromises();

    expect(model.currentPage).toBe(1);
    expect(wrapper.emitted('change')).toBeUndefined();
  });

  it('禁用状态下不响应翻页', async () => {
    const { wrapper, model } = mountPagination({
      props: { compact: true, disabled: true },
      config: { layout: ['prev', 'next'], total: 100 },
    });

    await wrapper.find('.pagination--next').trigger('click');
    await flushPromises();

    expect(model.currentPage).toBe(1);
  });

  it('loading 时不响应翻页', async () => {
    const { wrapper, model } = mountPagination({
      props: { compact: true, loading: true },
      config: { layout: ['prev', 'next'], total: 100 },
    });

    await wrapper.find('.pagination--next').trigger('click');
    await flushPromises();

    expect(model.currentPage).toBe(1);
  });

  it('切换每页条数时回到第一页', async () => {
    const { wrapper, model } = mountPagination({
      props: { compact: true },
      config: {
        layout: ['sizes', 'prev', 'next'],
        total: 100,
        pageSize: 10,
        currentPage: 3,
      },
    });

    const [minus] = wrapper.findAll('.pagination--sizes .el-icon');
    await minus!.trigger('click');
    await flushPromises();

    // pageSize 10 的前一项不存在（已是第一项），不应发生变化
    expect(model.pageSize).toBe(10);

    const plus = wrapper.findAll('.pagination--sizes .el-icon')[1];
    await plus!.trigger('click');
    await flushPromises();

    expect(model.pageSize).toBe(20);
    // 改页长后 currentPage 先归 1，再抛出 change
    expect(model.currentPage).toBe(1);
  });

  describe('sizes 步进按钮', () => {
    const getSteps = (wrapper: ReturnType<typeof mountPagination>['wrapper']) => {
      const icons = wrapper.findAll('.pagination--sizes .pagination--sizes-step');
      return [icons[0]!, icons[1]!] as const;
    };

    it('首档：减号禁用且提示没有更小档位，加号可用并显示下一档', () => {
      const { wrapper } = mountPagination({
        props: { compact: true },
        config: { pageSize: 10 },
      });
      const [minus, plus] = getSteps(wrapper);

      expect(minus.classes()).toContain('is-disabled');
      expect(minus.attributes('title')).toBe('没有更小的每页条数');
      expect(plus.classes()).not.toContain('is-disabled');
      expect(plus.attributes('title')).toBe('20 条/页');
    });

    it('末档：加号禁用且提示没有更大档位，减号显示上一档', () => {
      const { wrapper } = mountPagination({
        props: { compact: true },
        config: { pageSize: 500 },
      });
      const [minus, plus] = getSteps(wrapper);

      expect(plus.classes()).toContain('is-disabled');
      expect(plus.attributes('title')).toBe('没有更大的每页条数');
      expect(minus.classes()).not.toContain('is-disabled');
      expect(minus.attributes('title')).toBe('200 条/页');
    });

    it('stream 下提示单位跟随「次」', () => {
      const { wrapper } = mountPagination({
        props: { compact: true, stream: true },
        config: { pageSize: 10 },
      });
      const [, plus] = getSteps(wrapper);

      expect(plus.attributes('title')).toBe('20 条/次');
      expect(wrapper.find('.pagination--sizes').attributes('title')).toBe(
        '单次加载数量',
      );
    });

    it('整体禁用时两侧都禁用', () => {
      const { wrapper } = mountPagination({
        props: { compact: true, disabled: true },
        config: { pageSize: 20 },
      });
      const [minus, plus] = getSteps(wrapper);

      expect(minus.classes()).toContain('is-disabled');
      expect(plus.classes()).toContain('is-disabled');
    });

    it('点击禁用的步进按钮不改变页长', async () => {
      const { wrapper, model } = mountPagination({
        props: { compact: true },
        config: { pageSize: 10 },
      });
      const [minus] = getSteps(wrapper);

      await minus.trigger('click');
      await flushPromises();

      expect(model.pageSize).toBe(10);
    });
  });
});

describe('CkPagination 流式加载', () => {
  it('紧凑形态下点击「加载更多」抛出 loadMore', async () => {
    const { wrapper } = mountPagination({
      props: { compact: true, stream: true, loaded: 10 },
      config: { layout: ['loadMore'], total: 100 },
    });

    const loadMore = wrapper.find('.pagination-loadmore');
    expect(loadMore.exists()).toBe(true);

    await loadMore.find('.el-button').trigger('click');

    expect(wrapper.emitted('loadMore')).toHaveLength(1);
  });

  it('已加载条数达到总数时只禁用按钮，不置灰计数', async () => {
    const { wrapper } = mountPagination({
      props: { compact: true, stream: true, loaded: 100 },
      config: { layout: ['loadMore'], total: 100 },
    });

    // 「已加载完」不是「禁用」：容器保持正常颜色，只有按钮自己进入禁用态，
    // 否则「已加载 / 总数量」会被误读成数据不可用
    const loadMore = wrapper.find('.pagination-loadmore');
    expect(loadMore.classes()).not.toContain('is-disabled');

    const button = loadMore.find('.el-button');
    expect(button.attributes('disabled')).toBeDefined();
    expect(button.attributes('title')).toBe('没有更多了');

    await button.trigger('click');

    expect(wrapper.emitted('loadMore')).toBeUndefined();
  });

  it('整体禁用时置灰「加载更多」与计数', () => {
    const { wrapper } = mountPagination({
      props: { compact: true, stream: true, disabled: true, loaded: 10 },
      config: { layout: ['loadMore'], total: 100 },
    });

    const loadMore = wrapper.find('.pagination-loadmore');
    expect(loadMore.classes()).toContain('is-disabled');
    expect(loadMore.find('.el-button').attributes('disabled')).toBeDefined();
  });

  it('加载中时禁用「加载更多」，但不置灰计数', async () => {
    const { wrapper } = mountPagination({
      props: { compact: true, stream: true, loading: true, loaded: 10 },
      config: { layout: ['loadMore'], total: 100 },
    });

    const loadMore = wrapper.find('.pagination-loadmore');
    // loading 只拦交互，不让文字变灰
    expect(loadMore.classes()).not.toContain('is-disabled');

    const button = loadMore.find('.el-button');
    expect(button.classes()).toContain('is-loading');

    await button.trigger('click');

    expect(wrapper.emitted('loadMore')).toBeUndefined();
  });

  it('流式加载会剔除 pager / total 片段，避免出现第二份计数', () => {
    const layout: PaginationLayout[] = ['pager', 'total', 'loadMore'];
    const { wrapper } = mountPagination({
      props: { compact: true, stream: true, loaded: 10 },
      config: { layout, total: 100 },
    });

    expect(wrapper.find('.pagination--pager').exists()).toBe(false);
    expect(wrapper.find('.pagination--total').exists()).toBe(false);
    expect(wrapper.find('.pagination-loadmore').exists()).toBe(true);
  });
});

describe('CkPagination 国际化', () => {
  /**
   * 用 ElConfigProvider 包裹 CkPagination，验证 EP 组件与自研文案同步切换。
   */
  const mountWithLocale = (locale: typeof en | typeof zhCn) => {
    const model = reactive(getDefaultPaginationConfig({ total: 100 }));
    const Parent = defineComponent({
      render() {
        return h(
          ElConfigProvider,
          { locale },
          {
            default: () =>
              h(CkPagination, {
                modelValue: model,
                compact: true,
                'onUpdate:modelValue': (value: PaginationConfig) => {
                  Object.assign(model, value);
                },
              }),
          },
        );
      },
    });

    return mount(Parent, { global }).find('.pagination--total');
  };

  it('无 Provider 时默认中文，total 复用 EP 词典', () => {
    const { wrapper } = mountPagination({
      props: { compact: true },
      config: { total: 100 },
    });

    expect(wrapper.find('.pagination--total').text()).toBe('共 100 条');
  });

  it('跟随 ElConfigProvider 的英文语言包，total 与自建词条同步切换', () => {
    expect(mountWithLocale(en).text()).toBe('Total 100');
  });

  it('跟随 ElConfigProvider 的中文语言包', () => {
    expect(mountWithLocale(zhCn).text()).toBe('共 100 条');
  });

  it('自研词条随语言切换（loadMore 按钮 title）', () => {
    const getLoadMoreTitle = (locale: typeof en | typeof zhCn) => {
      const model = reactive(
        getDefaultPaginationConfig({ total: 100, layout: ['loadMore'] }),
      );
      const Parent = defineComponent({
        render() {
          return h(
            ElConfigProvider,
            { locale },
            {
              default: () =>
                h(CkPagination, {
                  modelValue: model,
                  compact: true,
                  stream: true,
                  loaded: 10,
                }),
            },
          );
        },
      });

      return mount(Parent, { global })
        .find('.pagination-loadmore .el-button')
        .attributes('title');
    };

    expect(getLoadMoreTitle(zhCn)).toBe('加载更多');
    expect(getLoadMoreTitle(en)).toBe('Load more');
  });
});
