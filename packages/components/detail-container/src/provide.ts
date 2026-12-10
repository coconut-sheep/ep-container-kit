import type { DetailItemProps } from './detail-item.ts';
import type { ConfigProvideKey } from '@ep-container-kit/types';

/**
 * 展示容器可以通过 provide/inject 下发的配置项
 */
export type DetailContainerProvideConfig = Pick<
  DetailItemProps,
  | 'labelClass'
  | 'labelWidth'
  | 'labelPosition'
  | 'labelWrap'
  | 'valueClass'
  | 'valueEllipsis'
  | 'dicLoader'
  | 'dicLabelProp'
  | 'enumValueProp'
  | 'enumLabelProp'
>;

/**
 * 展示容器相关的 Provide 注入 key
 * @description 由`CkDetailContainer`、`CkDetailItem`、`CkDetailItemSchema`消费
 */
export const DETAIL_CONTAINER_PROVIDER: ConfigProvideKey<DetailContainerProvideConfig> =
  Symbol('detailContainerProvider');

/**
 * 展示容器 provide 有配置 key 列表
 * @description 只有列在此处的配置项才会被 provide/inject 处理，新增配置项时需要同步维护
 */
export const DETAIL_CONTAINER_PROVIDE_KEY: (keyof DetailContainerProvideConfig)[] =
  [
    'labelClass',
    'labelWidth',
    'labelPosition',
    'labelWrap',
    'valueClass',
    'valueEllipsis',
    'dicLoader',
    'dicLabelProp',
    'enumValueProp',
    'enumLabelProp',
  ];
