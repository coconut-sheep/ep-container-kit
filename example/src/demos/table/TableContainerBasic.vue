<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { ElTable, ElTableColumn, ElTag } from 'element-plus';
  import {
    CkPagination,
    CkTableContainer,
    getDefaultPaginationConfig,
    type PaginationConfig,
  } from 'ep-container-kit';

  type User = {
    id: number;
    date: string;
    name: string;
    address: string;
    status: 'enabled' | 'disabled';
  };

  const users = ref<User[]>(
    Array.from({ length: 47 }, (_, index) => {
      const serial = String(index + 1).padStart(2, '0');
      return {
        id: index + 1,
        date: '2016-05-03',
        name: `${['Tom', 'Jerry', 'Alice', 'Bob'][index % 4]} ${serial}`,
        address: 'No. 189, Grove St, Los Angeles',
        status: index % 3 === 0 ? 'disabled' : 'enabled',
      };
    }),
  );

  const pagination = ref<PaginationConfig>(
    getDefaultPaginationConfig({ total: users.value.length, pageSize: 10 }),
  );

  const currentRows = computed(() => {
    const { currentPage, pageSize } = pagination.value;
    const start = (currentPage - 1) * pageSize;
    return users.value.slice(start, start + pageSize);
  });
</script>

<template>
  <!-- 固定高度，表格在内容区内滚动 -->
  <CkTableContainer height="320">
    <ElTable :data="currentRows" height="100%" border stripe>
      <ElTableColumn prop="name" label="姓名" min-width="140" />
      <ElTableColumn prop="address" label="地址" min-width="220" />
      <ElTableColumn label="状态" width="100">
        <template #default="{ row }">
          <ElTag
            :type="row.status === 'enabled' ? 'success' : 'info'"
            size="small"
          >
            {{ row.status === 'enabled' ? '启用' : '停用' }}
          </ElTag>
        </template>
      </ElTableColumn>
    </ElTable>

    <template #footer>
      <CkPagination v-model="pagination" />
    </template>
  </CkTableContainer>
</template>
