<script setup lang="ts">
  import { CkPageContainer, CkPageContent } from 'ep-container-kit';

  const blocks = [
    {
      title: '概览',
      text: '页面容器铺满父级，内容超出时由容器自身滚动。',
    },
    {
      title: '区块二',
      text: '每块内容都由 page-content 提供标题栏与内容区。',
    },
    {
      title: '变更记录',
      text: '多块内容按纵向排列，间距一致。',
    },
  ];
</script>

<template>
  <div class="page-container-basic">
    <CkPageContainer class="page-container-basic__inner">
      <CkPageContent
        v-for="block in blocks"
        :key="block.title"
        :title="block.title"
        :full-height="false"
      >
        <p class="page-container-basic__text">{{ block.text }}</p>
      </CkPageContent>
    </CkPageContainer>
  </div>
</template>

<style scoped lang="scss">
  .page-container-basic {
    height: 320px;
    overflow: hidden;
    border: 1px solid var(--el-border-color);
    border-radius: 8px;

    // 纵向排列多张 page-content
    &__inner {
      flex-direction: column;
      row-gap: 12px;
    }

    &__text {
      width: 100%;
      margin: 0;
      font-size: 13px;
      line-height: 1.7;
      color: var(--el-text-color-regular);
    }
  }
</style>
