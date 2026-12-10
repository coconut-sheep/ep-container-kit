<script setup lang="ts">
  import { CkPageContent } from 'ep-container-kit';
  import DemoBlock from '@/components/DemoBlock.vue';
  import DemoPage from '@/components/DemoPage.vue';
  import TreeContainerBasic from '@/demos/tree/TreeContainerBasic.vue';
  import treeContainerBasicSource from '@/demos/tree/TreeContainerBasic.vue?raw';
  import TreeContainerFilter from '@/demos/tree/TreeContainerFilter.vue';
  import treeContainerFilterSource from '@/demos/tree/TreeContainerFilter.vue?raw';
</script>

<template>
  <DemoPage>
    <CkPageContent title="基础搜索" :full-height="false">
      <DemoBlock
        :code="treeContainerBasicSource"
        description="filterAuto 默认 true，搜索框输入或点击清空时容器自动调用 treeRef.filter。默认过滤用 node.label，它按 :props 的 label 映射解析，数据字段叫 title 也能正常搜索。"
      >
        <TreeContainerBasic />
      </DemoBlock>
    </CkPageContent>

    <CkPageContent title="自定义规则与外部触发" :full-height="false">
      <DemoBlock
        :code="treeContainerFilterSource"
        description="filterMethod 让名称与编码都能命中；filterAuto=false 时容器不自动过滤，改由外部输入框调自己的 treeRef.filter——规则由容器给，触发时机由外部控。"
      >
        <TreeContainerFilter />
      </DemoBlock>
    </CkPageContent>
  </DemoPage>
</template>
