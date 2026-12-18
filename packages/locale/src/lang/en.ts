import type { CkLocaleMessages } from '../types';

/**
 * 英文词典。
 *
 * @description 按组件命名空间分组，结构受 {@link CkLocaleMessages} 约束，
 * 缺少或多余字段都会在编译期报错。
 */
export default {
  pagination: {
    total: 'Total {total}',
    pageSize: '/page',
    loadMore: 'Load more',
    noMore: 'No more',
    loadedOfTotal: 'Loaded / Total',
    noSmallerPageSize: 'No smaller page size',
    noLargerPageSize: 'No larger page size',
    perLoad: 'Items per load',
    timesUnit: 'items/load',
  },
} satisfies CkLocaleMessages;
