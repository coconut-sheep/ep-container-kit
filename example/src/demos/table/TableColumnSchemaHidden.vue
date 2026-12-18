<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { ElSwitch, ElTable } from 'element-plus';
  import {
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

  /** 是否隐藏「状态」列 */
  const hideStatus = ref(false);

  const columns = [
    { prop: 'name', label: '姓名', minWidth: 120 },
    { prop: 'address', label: '地址', minWidth: 220 },
    { prop: 'status', label: '状态', width: 100 },
  ] satisfies TableColumnItem<User>[];

  /**
   * `hidden` 为真的项不会被渲染成列
   */
  const visibleColumns = computed(() => {
    return columns.map((item) => {
      if (item.prop !== 'status') {
        return item;
      }
      return { ...item, hidden: hideStatus.value };
    });
  });
</script>

<template>
  <div class="table-hidden">
    <div class="table-hidden__toolbar">
      <span class="table-hidden__label">隐藏「状态」列</span>
      <ElSwitch v-model="hideStatus" />
    </div>

    <CkTableContainer height="220">
      <ElTable :data="rows" height="100%" border>
        <CkTableColumnSchema :schema="visibleColumns">
          <template #default="{ row, column }">
            {{ row[column.property as keyof User] }}
          </template>
        </CkTableColumnSchema>
      </ElTable>
    </CkTableContainer>
  </div>
</template>

<style scoped lang="scss">
  .table-hidden {
    display: flex;
    flex-direction: column;
    row-gap: 10px;

    &__toolbar {
      display: flex;
      align-items: center;
      column-gap: 10px;
    }

    &__label {
      font-size: 13px;
      color: var(--el-text-color-regular);
    }
  }
</style>
