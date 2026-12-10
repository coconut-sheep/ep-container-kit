import TreeContainer from './src/tree-container.vue';
import { withInstall } from '@ep-container-kit/utils';

/**
 * 树容器
 */
export const CkTreeContainer = withInstall(TreeContainer);

export type {
  TreeContainerProps,
  TreeContainerSlots,
  TreeContainerFilter,
  TreeFilterNode,
} from './src/tree-container';

export default CkTreeContainer;
