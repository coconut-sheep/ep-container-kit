import { buildComponentName } from '@ep-container-kit/constants';
import type {
  AnyRecord,
  BaseDefaultPropsHolder,
  BaseDefaultPropsSource,
  BasePropSlots,
} from '@ep-container-kit/types';
import type { DetailItemItem } from './detail-item.ts';
import type { DetailContainerProvideConfig } from './provide.ts';

export const COMPONENT_NAME = buildComponentName('DetailItemSchema');

export const COMPONENT_DEFAULT_PROPS_HOLDER: BaseDefaultPropsHolder<DetailItemSchemaProps> =
  {
    labelWrap: undefined,
    valueEllipsis: undefined,
  };

export const COMPONENT_DEFAULT_PROPS: BaseDefaultPropsSource<DetailItemSchemaProps> =
  {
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
 * DetailItemSchema的Props类型
 */
export type DetailItemSchemaProps<T extends AnyRecord = AnyRecord> = {
  source: T;
  /**
   * schema配置
   */
  schema: DetailItemItem<T>[];
} & DetailContainerProvideConfig;

/**
 * DetailItemSchema的Item类型
 */
export type DetailItemSchemaItem<T extends AnyRecord = AnyRecord> =
  DetailItemSchemaProps<T>;

/**
 * DetailItemSchema的 slots
 */
export type DetailItemSchemaSlots = BasePropSlots;
