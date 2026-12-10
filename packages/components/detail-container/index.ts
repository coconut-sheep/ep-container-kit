import { withInstall } from '@ep-container-kit/utils';
import DetailContainer from './src/detail-container.vue';
import DetailItem from './src/detail-item.vue';
import DetailItemSchema from './src/detail-item-schema.vue';

/**
 * 展示容器组件，用于批量渲染 DetailItem
 */
export const CkDetailContainer = withInstall(DetailContainer);

/**
 * 展示项组件，可直接使用，也用于被 CkDetailContainer 批量渲染
 */
export const CkDetailItem = withInstall(DetailItem);

/**
 * 基于 schema 批量选择 DetailItem 的容器组件
 */
export const CkDetailItemSchema = withInstall(DetailItemSchema);

export type {
  DetailContainerProps,
  DetailContainerSlots,
} from './src/detail-container';

export type {
  DetailItemProps,
  DetailItemItem,
  DetailItemSlots,
} from './src/detail-item';

export { ENUM_RAW_ITEM } from './src/detail-item';

export type {
  DetailItemSchemaProps,
  DetailItemSchemaItem,
  DetailItemSchemaSlots,
} from './src/detail-item-schema';

export {
  type DetailContainerProvideConfig,
  DETAIL_CONTAINER_PROVIDE_KEY,
  DETAIL_CONTAINER_PROVIDER,
} from './src/provide';

export default CkDetailContainer;
