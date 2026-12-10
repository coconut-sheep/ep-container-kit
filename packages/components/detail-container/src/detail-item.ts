import { buildComponentName } from '@ep-container-kit/constants';
import type {
  AnyRecord,
  AnyValue,
  Arrayable,
  BaseDefaultPropsHolder,
  BaseDefaultPropsSource,
  DictItem,
  EnumItem,
} from '@ep-container-kit/types';
import type { VNode } from 'vue';
import type { DetailContainerProvideConfig } from './provide.ts';

export const COMPONENT_NAME = buildComponentName('DetailItem');

/**
 * 枚举项原始值标记
 * @description 作为 `enumLabelProp` 的特殊取值，指定时直接使用匹配到的枚举项对象，而非读取其某个属性
 * @description 使用 Symbol 而非字符串，避免与枚举项自身的拓展属性名冲突
 */
export const ENUM_RAW_ITEM: unique symbol = Symbol('ENUM_RAW_ITEM');

export const COMPONENT_DEFAULT_PROPS_HOLDER: BaseDefaultPropsHolder<DetailItemProps> =
  {
    visible: undefined,
    empty: undefined,
    labelWrap: undefined,
    valueEllipsis: undefined,
  };

export const COMPONENT_DEFAULT_PROPS: BaseDefaultPropsSource<DetailItemProps> =
  {
    visible: true,
    empty: false,
    labelClass: '',
    labelWidth: '',
    labelPosition: 'left',
    labelWrap: false,
    valueClass: '',
    valueEllipsis: false,
    dicCode: '',
    dicLabelProp: 'label',
    enumValueProp: 'value',
    enumLabelProp: 'label',
  };

/**
 * 展示项的 props
 */
export type DetailItemProps = {
  /**
   * 是否显示，与v-show同理
   * @default true
   */
  visible?: boolean;
  /**
   * 是否为空容器
   * @description 当该值为`true`时，组件仅保留容器，不显示任何内容
   * @description 优先级高于控制是否渲染之外的所有属性
   * @default false
   */
  empty?: boolean;
  /**
   * 标题
   */
  label?: string;
  /**
   * 附加给标题的class
   * @default ''
   */
  labelClass?: string;
  /**
   * 标题的宽度
   * @default ''
   */
  labelWidth?: string | number;
  /**
   * 标题的位置
   * @description 与`ElFormItem`的`labelPosition`属性同理
   * @default 'left'
   */
  labelPosition?: 'left' | 'right' | 'top';
  /**
   * 标题是否允许换行
   * @description 在标题宽度不够但是又希望标题完整显示时，可以将该值设置为`true`
   * @default false
   */
  labelWrap?: boolean;
  /**
   * 内容
   */
  value?: AnyValue;
  /**
   * 附加给内容的class
   * @default ''
   */
  valueClass?: string;
  /**
   * 内容是否进行超出部分显示省略号处理
   * @default false
   */
  valueEllipsis?: boolean;
  /**
   * 字典编码，如果value是字典编码值，可传入此属性，将会自动根据字典编码值显示对应的中文名称
   * 优先级高于`enumSource`属性
   * @default ''
   */
  dicCode?: string;
  /**
   * 字典项加载方法，
   * @description 用于处理怎么通过dicCode和传入的value来查找指定的字典项
   * @description 注意，只查找字典项，不查找字典项的值
   * @description 当该属性不存在时，`dicCode`属性无法生效
   * @example
   * ```ts
   * const dicLoader = (dicCode: string, value: AnyValue) => {
   *    return dicStore.getDicItem(dicCode, value); // { label: '1', value: 1 }
   * }
   * ```
   */
  dicLoader?: (dicCode: string, value: AnyValue) => DictItem;
  /**
   * 指定字典标题的属性名
   * @default 'label'
   */
  dicLabelProp?: keyof DictItem;
  /**
   * 枚举数据源，如果value是枚举值，可传入此属性，将会自动根据枚举值显示对应的枚举属性
   */
  enumSource?: Record<string, EnumItem>;
  /**
   * 指定枚举值的属性名
   * @default "value"
   */
  enumValueProp?: keyof EnumItem;
  /**
   * 指定枚举标题的属性名
   * @description 传入 `ENUM_RAW_ITEM` 时，直接使用匹配到的枚举项对象
   * @description 未传或传 `undefined`/`null` 时，走注入值或默认值 `label`
   * @default "label"
   */
  enumLabelProp?: keyof EnumItem | typeof ENUM_RAW_ITEM;
  /**
   * 自定义格式化方法
   * @description 当enum和dic的配置有效时，`next`为查找到的`dicItem`或`enumItem`
   * @description 返回值限定为字符串；若需自定义 VNode 渲染，请使用 `DetailItemSlots.default` 插槽
   * @param prev DetailItem组件格式化前的数据，即传入的原始 value
   * @param next DetailItem组件格式化后的数据，即经过 dicCode 或 enumSource 处理后的数据
   * @param props DetailItem组件的props配置
   * @example
   * ```ts
   * const formatter = (_prev: AnyValue, next: AnyValue, _props: DetailItemProps) => {
   *    return next? 'label1' : '-';
   * }
   * ```
   */
  formatter?: (
    prev: AnyValue,
    next: AnyValue,
    props: Omit<DetailItemProps, 'formatter'>,
  ) => string;
};

/**
 * 展示项类型
 */
export type DetailItemItem<T extends AnyRecord = AnyRecord> = {
  /**
   * 是否隐藏，与v-if同理，优先级高于一切
   * @default false
   */
  hidden?: boolean;
  /**
   * 属性，表示从数据源对象的哪个属性中取值
   * @description 当该值为 falsy 或在数据源对象中不存在该属性，时，不从数据源中取值，数据由组件内部自己持有
   * @description 当该值为 truthy 时，模板中名为 `slot_${prop}` 的插槽有效，且优先级最高，会覆盖默认插槽的其它来源
   */
  prop?: string | Extract<keyof T, string>;
  /**
   * 显示的标题，可以被attrs中的label覆盖
   */
  label?: string;
  /**
   * DetailItem组件的props配置
   */
  props?: DetailItemProps & AnyRecord;
  /**
   * 自定义插槽，在预设的DetailItem组件存在时有生效
   */
  slots?: DetailItemSlots;
  /**
   * render函数，优先级仅次于`hidden`
   * @param data 数据源对象
   * @param DetailItem的props配置
   * @param DetailItem的provide的Props配置
   */
  render?: (
    data: T,
    props: DetailItemProps,
    provideProps: DetailContainerProvideConfig,
  ) => Arrayable<VNode>;
};

/**
 * 展示项的 slots
 */
export type DetailItemSlots = {
  /**
   * 默认插槽
   * @param prev 源数据，即传入的value原始值
   * @param next 格式化后的数据，即，经过dicCode或enumSource处理后的数据
   */
  default?: (scope: { prev: AnyValue; next: AnyValue }) => Arrayable<VNode>;
  /**
   * 标题插槽
   */
  label?: (scope: { label: string }) => Arrayable<VNode>;
};
