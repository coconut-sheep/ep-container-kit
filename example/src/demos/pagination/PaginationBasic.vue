<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { ElSwitch, ElTable, ElTableColumn, ElTag } from 'element-plus';
  import {
    CkPagination,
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

  /** 分页配置，`total` 为数据总条数 */
  const pagination = ref<PaginationConfig>(
    getDefaultPaginationConfig({ total: users.value.length, pageSize: 10 }),
  );

  /** 是否禁用整个分页器 */
  const disabled = ref(false);

  /** 最近一次操作，用于观察 change 的触发时机 */
  const lastChange = ref('');

  const currentRows = computed(() => {
    const { currentPage, pageSize } = pagination.value;
    const start = (currentPage - 1) * pageSize;
    return users.value.slice(start, start + pageSize);
  });

  // 页码或每页条数变更
  const handleChange = (config: PaginationConfig) => {
    lastChange.value = `第 ${config.currentPage} 页 / 每页 ${config.pageSize} 条`;
  };
</script>

<template>
  <div class="pagination-basic">
    <div class="pagination-basic__toolbar">
      <span class="pagination-basic__label">禁用分页器</span>
      <ElSwitch v-model="disabled" />
      <span class="pagination-basic__hint">{{ lastChange || '尚未操作' }}</span>
    </div>

    <ElTable :data="currentRows" border stripe>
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

    <CkPagination
      v-model="pagination"
      :disabled="disabled"
      @change="handleChange"
    />
  </div>
</template>

<style scoped lang="scss">
  .pagination-basic {
    display: flex;
    flex-direction: column;
    row-gap: 12px;

    &__toolbar {
      display: flex;
      align-items: center;
      column-gap: 10px;
    }

    &__label {
      font-size: 13px;
      color: var(--el-text-color-regular);
    }

    &__hint {
      font-size: 13px;
      color: var(--el-text-color-secondary);
    }
  }
</style>
