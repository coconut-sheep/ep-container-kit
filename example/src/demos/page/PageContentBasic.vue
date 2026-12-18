<script setup lang="ts">
  import { computed, ref } from 'vue';
  import {
    ElButton,
    ElInput,
    ElTable,
    ElTableColumn,
    ElTag,
  } from 'element-plus';
  import { CkPageContent } from 'ep-container-kit';

  type User = {
    id: number;
    name: string;
    address: string;
    status: 'enabled' | 'disabled';
  };

  const users = ref<User[]>([
    {
      id: 1,
      name: 'Tom',
      address: 'No. 189, Grove St, Los Angeles',
      status: 'enabled',
    },
    {
      id: 2,
      name: 'Jerry',
      address: 'No. 189, Grove St, Los Angeles',
      status: 'disabled',
    },
    {
      id: 3,
      name: 'Alice',
      address: 'No. 189, Grove St, Los Angeles',
      status: 'enabled',
    },
  ]);

  const keyword = ref('');

  const filteredUsers = computed(() => {
    const key = keyword.value.trim();
    if (!key) {
      return users.value;
    }
    return users.value.filter((item) => {
      return item.name.includes(key) || item.address.includes(key);
    });
  });
</script>

<template>
  <CkPageContent
    title="用户列表"
    :full-height="false"
    body-class="flex flex-column row-gap-10"
  >
    <template #header>
      <div class="page-content-basic__toolbar">
        <ElInput
          v-model="keyword"
          class="page-content-basic__input"
          clearable
          placeholder="按姓名或地址过滤"
        />
        <ElButton type="primary">搜索</ElButton>
      </div>
    </template>

    <ElTable :data="filteredUsers" border stripe>
      <ElTableColumn prop="name" label="姓名" min-width="120" />
      <ElTableColumn prop="address" label="地址" min-width="220" />
      <ElTableColumn label="状态" width="100">
        <template #default="{ row }">
          <ElTag :type="row.status === 'enabled' ? 'success' : 'info'">
            {{ row.status === 'enabled' ? '启用' : '停用' }}
          </ElTag>
        </template>
      </ElTableColumn>
    </ElTable>
  </CkPageContent>
</template>

<style scoped lang="scss">
  .page-content-basic {
    &__toolbar {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      column-gap: 8px;
    }

    &__input {
      width: 220px;
    }
  }
</style>
