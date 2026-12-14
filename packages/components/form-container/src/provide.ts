import type { ConfigProvideKey } from '@ep-container-kit/types';
import type { FormContainerProps } from './form-container';
import { ElForm, type FormProps } from 'element-plus';
import { getPropsKeys } from '@ep-container-kit/utils';

/**
 * 表单容器可通过 provide/inject 下发的配置项
 */
export type FormContainerProvideConfig = Omit<FormContainerProps, 'schema'>;

/**
 * 表单相关的 Provide 注入 key
 * @description 由`CkConfigProvider`提供，供`CkFormContainer`消费
 */
export const FORM_CONTAINER_PROVIDER: ConfigProvideKey<FormContainerProvideConfig> =
  Symbol('formContainerProvider');

/**
 * 表单容器 provide 的配置 key 列表
 */
export const FORM_CONTAINER_PROVIDE_KEYS: (keyof FormContainerProvideConfig)[] =
  [
    ...getPropsKeys<FormProps>(ElForm.props, ['model'], false),
    'vertical',
    'itemMinWidth',
    'itemMaxWidth',
  ] as (keyof FormContainerProvideConfig)[];

/**
 * 表单项可通过 provide/inject 下发的配置项
 */
export type FormItemProvideConfig = Pick<
  FormContainerProps,
  'labelPosition' | 'labelWidth' | 'itemMinWidth' | 'itemMaxWidth'
>;

/**
 * 表单项相关的 Provide 注入 key
 * @description 由`CkConfigProvider`、`CkFormContainer`、`CkFormItemSchema`提供，供`CkFormItem`消费
 */
export const FORM_ITEM_PROVIDER: ConfigProvideKey<FormItemProvideConfig> =
  Symbol('formItemProvider');

/**
 * 表单项 provide 的配置 key 列表
 */
export const FORM_ITEM_PROVIDER_KEYS: (keyof FormItemProvideConfig)[] = [
  'labelPosition',
  'labelWidth',
  'itemMinWidth',
  'itemMaxWidth',
];
