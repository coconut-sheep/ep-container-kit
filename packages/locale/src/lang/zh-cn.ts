import type { CkLocaleMessages } from '../types';

/**
 * 中文简体词典（默认语言）。
 *
 * @description 按组件命名空间分组，结构受 {@link CkLocaleMessages} 约束，
 * 缺少或多余字段都会在编译期报错。
 */
export default {
  pagination: {
    total: '共 {total} 条',
    pageSize: '条/页',
    loadMore: '加载更多',
    noMore: '没有更多了',
    loadedOfTotal: '已加载 / 总数量',
    noSmallerPageSize: '没有更小的每页条数',
    noLargerPageSize: '没有更大的每页条数',
    perLoad: '单次加载数量',
    timesUnit: '条/次',
  },
} satisfies CkLocaleMessages;
