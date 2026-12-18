<script setup lang="ts">
  import { ref } from 'vue';
  import {
    ElDescriptions,
    ElDescriptionsItem,
    ElIcon,
    ElMessage,
    ElSwitch,
  } from 'element-plus';
  import { Back } from '@element-plus/icons-vue';
  import { CkPageContent } from 'ep-container-kit';

  // 是否自定义返回图标
  const useCustomBackIcon = ref(false);

  const handleBack = () => {
    ElMessage.info('已触发 backClick');
  };
</script>

<template>
  <CkPageContent
    title="用户详情"
    show-back
    :full-height="false"
    body-class="flex flex-column row-gap-10"
    @back-click="handleBack"
  >
    <template #header>
      <label class="page-content-back__switch">
        自定义返回图标
        <ElSwitch v-model="useCustomBackIcon" />
      </label>
    </template>

    <template v-if="useCustomBackIcon" #back-icon>
      <ElIcon><Back /></ElIcon>
    </template>

    <ElDescriptions :column="2" border>
      <ElDescriptionsItem label="姓名">Tom</ElDescriptionsItem>
      <ElDescriptionsItem label="日期">2016-05-03</ElDescriptionsItem>
      <ElDescriptionsItem label="地址">
        No. 189, Grove St, Los Angeles
      </ElDescriptionsItem>
      <ElDescriptionsItem label="状态">启用</ElDescriptionsItem>
    </ElDescriptions>
  </CkPageContent>
</template>

<style scoped lang="scss">
  .page-content-back {
    &__switch {
      display: inline-flex;
      align-items: center;
      column-gap: 6px;
      font-size: 13px;
      color: var(--el-text-color-regular);
      cursor: pointer;
    }
  }
</style>
