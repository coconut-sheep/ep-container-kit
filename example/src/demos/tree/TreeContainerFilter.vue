<script setup lang="ts">
  import { ref } from 'vue';
  import { ElInput, ElTree } from 'element-plus';
  import { CkTreeContainer, type TreeContainerFilter } from 'ep-container-kit';

  type TreeNode = {
    code: string;
    label: string;
    children?: TreeNode[];
  };

  const treeRef = ref<InstanceType<typeof ElTree>>();

  const nodes = ref<TreeNode[]>([
    {
      code: '1',
      label: '一级 1',
      children: [
        { code: '1-1', label: '二级 1-1' },
        { code: '1-2', label: '二级 1-2' },
      ],
    },
    {
      code: '2',
      label: '一级 2',
      children: [
        { code: '2-1', label: '二级 2-1' },
        { code: '2-2', label: '二级 2-2' },
      ],
    },
  ]);

  // 按名称或编码过滤
  const filterMethod: TreeContainerFilter = (value, data, node) => {
    if (!value) {
      return true;
    }

    return (
      String(node.label).includes(value) ||
      String(data.code ?? '').includes(value)
    );
  };

  // 由外部输入框控制过滤时机
  const externalKeyword = ref('');
  const handleExternalInput = (value: string) => {
    treeRef.value?.filter(value);
  };
</script>

<template>
  <div style="display: flex; flex-direction: column; row-gap: 10px">
    <ElInput
      v-model="externalKeyword"
      placeholder="按名称或编码搜索"
      clearable
      @input="handleExternalInput"
    />

    <CkTreeContainer
      :tree-ref="treeRef"
      :filter-method="filterMethod"
      :filter-auto="false"
      style="height: 260px"
    >
      <template #default="{ filter }">
        <ElTree
          ref="treeRef"
          :data="nodes"
          node-key="code"
          :props="{ label: 'label', children: 'children' }"
          :filter-node-method="filter"
          default-expand-all
        />
      </template>
    </CkTreeContainer>
  </div>
</template>
