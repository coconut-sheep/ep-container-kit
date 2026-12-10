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

  // 显示字段叫 title 而非 label：默认过滤用 node.label，会跟随 props.label 的映射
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
  <!--
    filterAuto 默认 true：搜索框输入 / 点击清空时容器自动调 treeRef.filter(value)。
    默认过滤用 node.label，它按 :props="{ label: 'title' }" 解析成 title 字段，
    所以数据里没有 label 字段也能正常搜索
  -->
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
