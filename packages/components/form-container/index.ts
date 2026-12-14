import { withInstall } from '@ep-container-kit/utils';
import FormContainerVue from './src/form-container.vue';
import FormItemVue from './src/form-item.vue';
import FormItemSchemaVue from './src/form-item-schema.vue';

/**
 * 表单容器组件，用于批量渲染 FormItem
 */
export const CkFormContainer = withInstall(FormContainerVue);

/**
 * 表单项组件，可直接使用，也用于被 CkFormContainer 批量渲染
 */
export const CkFormItem = withInstall(FormItemVue);

/**
 * 基于 schema 批量渲染 FormItem 的容器组件
 */
export const CkFormItemSchema = withInstall(FormItemSchemaVue);

export type {
  FormContainerProps,
  FormContainerSlots,
  FormContainerEmits,
  FormContainerEmitsTuple,
  FormContainerInstance,
} from './src/form-container';

export type {
  FormItemAny,
  FormItemAutoComplete,
  FormItemBase,
  FormItemCascader,
  FormItemCheckbox,
  FormItemCheckboxGroup,
  FormItemColorPicker,
  FormItemCustom,
  FormItemDatePicker,
  FormItemInput,
  FormItemInputNumber,
  FormItemInputTag,
  FormItemProps,
  FormItemRadio,
  FormItemRadioGroup,
  FormItemRender,
  FormItemSelect,
  FormItemSlider,
  FormItemSwitch,
  FormItemTimePicker,
  FormItemTimeSelect,
  FormItemTreeSelect,
  FormContainerItem,
} from './src/form-item';

export type {
  FormItemSchemaProps,
  FormItemSchemaItem,
} from './src/form-item-schema';

export {
  type FormContainerProvideConfig,
  type FormItemProvideConfig,
  FORM_CONTAINER_PROVIDER,
  FORM_CONTAINER_PROVIDE_KEYS,
  FORM_ITEM_PROVIDER,
  FORM_ITEM_PROVIDER_KEYS,
} from './src/provide';

export default CkFormContainer;
