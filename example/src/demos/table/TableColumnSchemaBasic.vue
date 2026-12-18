<script setup lang="ts">
  import { ref } from 'vue';
  import { ElTable, ElTag } from 'element-plus';
  import {
    CkTableColumnSchema,
    CkTableContainer,
    type TableColumnItem,
  } from 'ep-container-kit';

  type User = {
    id: number;
    name: string;
    date: string;
    address: string;
    status: 'enabled' | 'disabled';
  };

  const rows = ref<User[]>([
    {
      id: 1,
      name: 'Tom',
      date: '2016-05-03',
      address: 'No. 189, Grove St, Los Angeles',
      status: 'enabled',
    },
    {
      id: 2,
      name: 'Jerry',
      date: '2016-05-02',
      address: 'No. 189, Grove St, Los Angeles',
      status: 'disabled',
    },
    {
      id: 3,
      name: 'Alice',
      date: '2016-05-04',
      address: 'No. 189, Grove St, Los Angeles',
      status: 'enabled',
    },
    {
      id: 4,
      name: 'Bob',
      date: '2016-05-01',
      address: 'No. 189, Grove St, Los Angeles',
      status: 'enabled',
    },
  ]);

  // 列配置
  const columns = [
    { prop: 'name', label: '姓名', minWidth: 100 },
    { prop: 'date', label: '日期', minWidth: 120 },
    { prop: 'address', label: '地址', minWidth: 220 },
    { prop: 'status', label: '状态', width: 100 },
  ] satisfies TableColumnItem<User>[];
</script>

<template>
  <CkTableContainer height="260">
    <ElTable :data="rows" height="100%" border>
      <!-- columnProps 提供所有列共享的属性 -->
      <CkTableColumnSchema
        :schema="columns"
        :column-props="{ align: 'center', showOverflowTooltip: true }"
      >
        <!-- 自定义状态列的显示 -->
        <template #slot_status="{ row }">
          <ElTag
            :type="row.status === 'enabled' ? 'success' : 'info'"
            size="small"
          >
            {{ row.status === 'enabled' ? '启用' : '停用' }}
          </ElTag>
        </template>
      </CkTableColumnSchema>
    </ElTable>
  </CkTableContainer>
</template>
