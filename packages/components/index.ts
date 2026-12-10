export * from './config-provider';
export * from './detail-container';
export * from './form-container';
export * from './page-container';
export * from './pagination';
export * from './table-container';
export * from './tree-container';

import { CkConfigProvider } from './config-provider';
import {
  CkDetailContainer,
  CkDetailItem,
  CkDetailItemSchema,
} from './detail-container';
import {
  CkFormContainer,
  CkFormItem,
  CkFormItemSchema,
} from './form-container';
import { CkPageContainer, CkPageContent } from './page-container';
import { CkPagination } from './pagination';
import { CkTableContainer, CkTableColumnSchema } from './table-container';
import { CkTreeContainer } from './tree-container';

/**
 * 组件库所有组件列表
 * @description 供全局注册（app.use(EpContainerKit)）时逐个安装
 */
export const components = [
  CkConfigProvider,
  CkDetailContainer,
  CkDetailItem,
  CkDetailItemSchema,
  CkFormContainer,
  CkFormItem,
  CkFormItemSchema,
  CkPageContainer,
  CkPageContent,
  CkPagination,
  CkTableContainer,
  CkTableColumnSchema,
  CkTreeContainer,
];
