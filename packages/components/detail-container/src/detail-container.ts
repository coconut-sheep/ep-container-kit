import { buildComponentName } from '@ep-container-kit/constants';
import type {
  AnyRecord,
  Arrayable,
  BaseDefaultPropsHolder,
  BaseDefaultPropsSource,
  BasePropSlots,
} from '@ep-container-kit/types';
import type { VNode } from 'vue';
import type { DetailItemItem } from './detail-item';
import type { DetailContainerProvideConfig } from './provide.ts';
import type { DetailItemSchemaProps } from '@ep-container-kit/components/detail-container';

export const COMPONENT_NAME = buildComponentName('DetailContainer');

export const COMPONENT_DEFAULT_PROPS_HOLDER: BaseDefaultPropsHolder<DetailContainerProps> =
  {
    vertical: undefined,
    contentFull: undefined,
  };

export const COMPONENT_DEFAULT_PROPS: BaseDefaultPropsSource<DetailContainerProps> =
  {
    vertical: false,
    width: '',
    height: '',
    maxHeight: '',
    rowGap: '10px',
    columnGap: '10px',
    limit: 0,
    titleClass: '',
    contentClass: '',
    contentFull: false,
    footerClass: '',
    source: () => {
      return {} as AnyRecord;
    },
    schema: () => {
      return [] as DetailItemItem[];
    },

    labelClass: '',
    labelWidth: '',
    labelPosition: 'left',
    labelWrap: false,
    valueClass: '',
    valueEllipsis: false,
    dicLabelProp: 'label',
    enumValueProp: 'value',
    enumLabelProp: 'label',
  };

/**
 * 展示容器的 props
 */
export type DetailContainerProps<T extends AnyRecord = AnyRecord> = {
  /**
   * 元素是否垂直布局
   * @default false
   */
  vertical?: boolean;
  /**
   * 宽度
   * @default ''
   */
  width?: number | string;
  /**
   * 高度
   * @default ''
   */
  height?: number | string;
  /**
   * 最大高度
   * @default ''
   */
  maxHeight?: number | string;
  /**
   * 垂直布局上的间隔，与css的`row-gap`属性一致，影响子元素的布局间隔
   * @default '10px'
   */
  rowGap?: number | string;
  /**
   * 水平布局上的间隔，与css的`column-gap`属性一致，影响子元素的布局间隔
   * @default '10px'
   */
  columnGap?: number | string;
  /**
   * 默认情况下，每行的元素数量，会影响到子元素的默认宽度
   * @description 为`0`时，表示不限制每行的子元素数量
   * @default 0
   */
  limit?: number;
  /**
   * 标题
   */
  title?: string;
  /**
   * 附加给标题的class
   * @default ''
   */
  titleClass?: string;
  /**
   * 附加给内容的class
   * @default ''
   */
  contentClass?: string;
  /**
   * 内容区是否撑满
   * @description 默认情况下，内容部分会有一个 padding:10px 的样式，将该属性设置为`true`，将不为内容区添加padding
   * @default false
   */
  contentFull?: boolean;
  /**
   * 附加给footer的class
   * @description ''
   */
  footerClass?: string;
} & DetailContainerProvideConfig &
  Pick<DetailItemSchemaProps<T>, 'schema' | 'source'>;

/**
 * 展示容器的 slots
 */
export type DetailContainerSlots = {
  /**
   * 头部插槽
   */
  header?: (scope: {
    title: DetailContainerProps['title'];
  }) => Arrayable<VNode>;
  /**
   * 默认插槽
   */
  default?: () => Arrayable<VNode>;
  /**
   * 底部插槽
   */
  footer?: () => Arrayable<VNode>;
} & BasePropSlots;
