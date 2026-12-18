/**
 * 组件库支持的语言标识。
 *
 * @description 取值与 Element Plus 语言包的 `name` 字段保持一致（如 `zh-cn` / `en`），
 * 宿主通过 `CkConfigProvider` / `ElConfigProvider` 的 `locale` 切换语言。
 * 目前仅支持中文简体与英文，未收录的语言会回退到 `zh-cn`。
 */
export type CkLocaleName = 'zh-cn' | 'en';

/**
 * 组件库文案的契约：按组件命名空间分组。
 *
 * @description 组件库的全部文案都在此定义，不复用 Element Plus 的词条，
 * 避免与 EP 的词典键和插值变量耦合。新增组件时在此加一个命名空间，
 * TypeScript 会要求 `lang/` 下的各语言词典同步补齐。
 */
export interface CkLocaleMessages {
  /**
   * CkPagination 的文案
   */
  pagination: {
    /**
     * 总条数，含 `{total}` 占位符
     */
    total: string;
    /**
     * 每页条数的单位后缀，如「条/页」
     */
    pageSize: string;
    /**
     * 加载更多的按钮提示
     */
    loadMore: string;
    /**
     * 没有更多数据时的按钮提示
     */
    noMore: string;
    /**
     * 已加载 / 总数量 的容器提示
     */
    loadedOfTotal: string;
    /**
     * 每页条数已是最小的提示
     */
    noSmallerPageSize: string;
    /**
     * 每页条数已是最大的提示
     */
    noLargerPageSize: string;
    /**
     * 流式加载下 sizes 区域的提示
     */
    perLoad: string;
    /**
     * 流式加载下每页条数的单位后缀，如「条/次」
     */
    timesUnit: string;
  };
}

/**
 * 组件命名空间，取自 {@link CkLocaleMessages} 的键
 */
export type CkNamespace = keyof CkLocaleMessages;
