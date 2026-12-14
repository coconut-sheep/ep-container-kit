<script setup lang="ts">
  import {
    COMPONENT_DEFAULT_PROPS,
    COMPONENT_DEFAULT_PROPS_HOLDER,
    COMPONENT_NAME,
    type TreeContainerFilter,
    type TreeContainerProps,
    type TreeContainerSlots,
    type TreeFilterNode,
  } from './tree-container';
  import { computed, ref, useAttrs } from 'vue';
  import {
    buildPropsDefaultValues,
    filterNullishProps,
    isFunction,
  } from '@ep-container-kit/utils';
  import type { TreeNodeData } from 'element-plus';

  defineOptions({
    name: COMPONENT_NAME,
    inheritAttrs: false,
  });

  defineSlots<TreeContainerSlots>();

  const props = withDefaults(
    defineProps<TreeContainerProps>(),
    COMPONENT_DEFAULT_PROPS_HOLDER,
  );

  const attrs = useAttrs();

  const defaultProps = buildPropsDefaultValues<TreeContainerProps>(
    COMPONENT_DEFAULT_PROPS,
  );
  const mergedProps = computed<TreeContainerProps>(() => {
    const definedProps = filterNullishProps(props);

    return {
      ...defaultProps,
      ...definedProps,
    };
  });

  const defaultFilter: TreeContainerFilter = (
    value: string,
    _data: TreeNodeData,
    node: TreeFilterNode,
  ) => {
    if (!value) {
      return true;
    }

    // EP 的 node.label 按 tree 的 props.label 配置解析，取不到时返回 ''
    return String(node.label).includes(value);
  };

  const treeFilter = computed<TreeContainerFilter>(() => {
    const { filterMethod } = mergedProps.value;
    if (filterMethod && isFunction(filterMethod)) {
      return filterMethod;
    }

    return defaultFilter;
  });

  const handleTreeFilter = (value: string) => {
    if (!mergedProps.value.filterAuto) {
      return;
    }

    if (!mergedProps.value.treeRef) {
      return;
    }

    mergedProps.value.treeRef?.filter(value);
  };

  const keyword = ref<string>('');
</script>

<template>
  <div class="tree-container" v-bind="attrs">
    <div class="tree-container--search">
      <el-input
        v-model="keyword"
        placeholder="请输入关键词查找"
        clearable
        @input="handleTreeFilter"
      />
    </div>
    <div class="tree-container--content">
      <slot :filter="treeFilter" />
    </div>
  </div>
</template>

<style scoped lang="scss">
  .tree-container {
    display: flex;
    flex-direction: column;
    row-gap: 10px;
    height: 100%;

    .tree-container--search {
      display: flex;
    }

    .tree-container--content {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: auto;
      padding: 10px;
      border: var(--el-border);
      border-radius: var(--el-border-radius-base);
    }
  }
</style>
