<script setup lang="ts">
  import { ref } from 'vue';
  import { ElTree } from 'element-plus';
  import { CkTreeContainer } from 'ep-container-kit';

  type Region = {
    code: string;
    title: string;
    children?: Region[];
  };

  const treeRef = ref<InstanceType<typeof ElTree>>();

  const regions = ref<Region[]>([
    {
      code: 'east',
      title: '华东',
      children: [
        { code: 'sh', title: '上海' },
        { code: 'hz', title: '杭州' },
        { code: 'nj', title: '南京' },
      ],
    },
    {
      code: 'south',
      title: '华南',
      children: [
        { code: 'gz', title: '广州' },
        { code: 'sz', title: '深圳' },
      ],
    },
    {
      code: 'north',
      title: '华北',
      children: [
        { code: 'bj', title: '北京' },
        { code: 'tj', title: '天津' },
      ],
    },
  ]);
</script>

<template>
  <CkTreeContainer :tree-ref="treeRef" style="height: 320px">
    <template #default="{ filter }">
      <ElTree
        ref="treeRef"
        :data="regions"
        node-key="code"
        :props="{ label: 'title', children: 'children' }"
        :filter-node-method="filter"
        default-expand-all
      />
    </template>
  </CkTreeContainer>
</template>
