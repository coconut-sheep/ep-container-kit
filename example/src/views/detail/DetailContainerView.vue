<script setup lang="ts">
  import { CkPageContent } from 'ep-container-kit';
  import DemoBlock from '@/components/DemoBlock.vue';
  import DemoPage from '@/components/DemoPage.vue';
  import DetailContainerBasic from '@/demos/detail/DetailContainerBasic.vue';
  import detailContainerBasicSource from '@/demos/detail/DetailContainerBasic.vue?raw';
  import DetailItemBasic from '@/demos/detail/DetailItemBasic.vue';
  import detailItemBasicSource from '@/demos/detail/DetailItemBasic.vue?raw';
  import DetailItemSchemaAdvanced from '@/demos/detail/DetailItemSchemaAdvanced.vue';
  import detailItemSchemaAdvancedSource from '@/demos/detail/DetailItemSchemaAdvanced.vue?raw';
</script>

<template>
  <DemoPage>
    <CkPageContent title="基础用法" :full-height="false">
      <DemoBlock
        :code="detailContainerBasicSource"
        description="用一份 schema 描述要展示的键值对，prop 指向数据源的同名属性；limit 控制每行列数，vertical 可切换为纵向排列。"
      >
        <DetailContainerBasic />
      </DemoBlock>
    </CkPageContent>

    <CkPageContent title="DetailItem 独立使用" :full-height="false">
      <DemoBlock
        :code="detailItemBasicSource"
        description="DetailItem 是键值对组件，可以脱离 schema 直接使用；支持字典映射、枚举查找，以及用 ENUM_RAW_ITEM 直接展示匹配到的枚举项对象。"
      >
        <DetailItemBasic />
      </DemoBlock>
    </CkPageContent>

    <CkPageContent title="Schema 高级用法" :full-height="false">
      <DemoBlock
        :code="detailItemSchemaAdvancedSource"
        description="优先级从高到低为：hidden > render / slot_${prop} > 默认渲染；formatter 在字典、枚举查找之后调用，只返回字符串；需要 VNode 时用 slots.default。"
      >
        <DetailItemSchemaAdvanced />
      </DemoBlock>
    </CkPageContent>
  </DemoPage>
</template>
