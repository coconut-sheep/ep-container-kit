<script setup lang="ts">
  import { ref } from 'vue';
  import { ElTable } from 'element-plus';
  import {
    CkConfigProvider,
    CkTableColumnSchema,
    CkTableContainer,
    type TableColumnItem,
  } from 'ep-container-kit';

  type User = {
    id: number;
    name: string;
    address: string;
    status: 'enabled' | 'disabled';
  };

  const rows = ref<User[]>([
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

  const columns = [
    { prop: 'name', label: '姓名', minWidth: 120 },
    { prop: 'address', label: '地址', minWidth: 220 },
    { prop: 'status', label: '状态', width: 100 },
  ] satisfies TableColumnItem<User>[];
</script>

<template>
  <div class="config-table">
    <CkConfigProvider
      :table-container="{ align: 'right', headerAlign: 'center' }"
    >
      <CkTableContainer height="240">
        <ElTable :data="rows" height="100%" border>
          <CkTableColumnSchema
            :schema="columns"
            :column-props="{ align: 'center' }"
          >
            <template #slot_status="{ row }">
              {{ row.status === 'enabled' ? '启用' : '停用' }}
            </template>
          </CkTableColumnSchema>
        </ElTable>
      </CkTableContainer>
    </CkConfigProvider>

    <p class="config-table__hint">
      全局配置统一设置列的对齐方式，组件上的
      <code>columnProps</code>
      可以单独调整。
    </p>
  </div>
</template>

<style scoped lang="scss">
  .config-table {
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
