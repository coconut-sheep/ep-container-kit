import { buildComponentName } from '@ep-container-kit/constants';
import {
  ElTree,
  type FilterNodeMethodFunction,
  type TreeNodeData,
} from 'element-plus';
import type {
  Arrayable,
  BaseDefaultPropsHolder,
  BaseDefaultPropsSource,
} from '@ep-container-kit/types';
import type { VNode } from 'vue';

export const COMPONENT_NAME = buildComponentName('TreeContainer');

export const COMPONENT_DEFAULT_PROPS_HOLDER: BaseDefaultPropsHolder<TreeContainerProps> =
  {
    filterAuto: undefined,
  };

export const COMPONENT_DEFAULT_PROPS: BaseDefaultPropsSource<TreeContainerProps> =
  {
    filterAuto: true,
  };

/**
 * 树容器的 props
 */
export type TreeContainerProps = {
  /**
   * 树实例的Ref
   */
  treeRef?: InstanceType<typeof ElTree>;
  /**
   * 树节点过滤方法
   */
  filterMethod?: TreeContainerFilter;
  /**
   * 是否自动过滤
   */
  filterAuto?: boolean;
};

/**
 * Tree 节点实例类型
 * @description 对齐 EP `filter-node-method` 的第三个参数；EP 顶层的 `TreeNode` 是 Table 的节点类型，不可复用
 */
export type TreeFilterNode = Parameters<FilterNodeMethodFunction>[2];

/**
 * 树容器的树节点过滤方法类型
 * @description 签名对齐 EP `FilterNodeMethodFunction`，`node.label` 是 EP 按 tree 的 `props.label` 配置解析后的显示文本
 */
export type TreeContainerFilter = (
  value: string,
  data: TreeNodeData,
  node: TreeFilterNode,
) => boolean;

/**
 * 树容器的 slots
 */
export type TreeContainerSlots = {
  /**
   * 默认插槽
   */
  default?: (scope: { filter: TreeContainerFilter }) => Arrayable<VNode>;
};
