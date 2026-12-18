<script setup lang="ts">
  import {
    CkConfigProvider,
    CkDetailContainer,
    type DetailItemItem,
  } from 'ep-container-kit';

  type Profile = {
    name: string;
    role: string;
    address: string;
    email: string;
  };

  const profile: Profile = {
    name: 'Tom',
    role: '前端工程师',
    address: 'No. 189, Grove St, Los Angeles',
    email: 'tom@example.com',
  };

  const schema: DetailItemItem<Profile>[] = [
    { prop: 'name', label: '姓名' },
    { prop: 'role', label: '岗位' },
    { prop: 'address', label: '地址' },
    { prop: 'email', label: '邮箱', props: { labelWidth: '140px' } },
  ];
</script>

<template>
  <div class="config-detail">
    <!-- 全局配置作用于所有详情项 -->
    <CkConfigProvider
      :detail-container="{ labelWidth: '96px', labelPosition: 'right' }"
    >
      <CkDetailContainer title="基本信息" :source="profile" :schema="schema" />
    </CkConfigProvider>

    <p class="config-detail__hint">
      全局配置让所有详情项的标签右对齐、宽 96px；邮箱一项单独设成了 140px。
    </p>
  </div>
</template>

<style scoped lang="scss">
  .config-detail {
    display: flex;
    flex-direction: column;
    row-gap: 10px;

    &__hint {
      margin: 0;
      font-size: 13px;
      line-height: 1.7;
      color: var(--el-text-color-secondary);
    }
  }
</style>
