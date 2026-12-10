<script setup lang="ts">
  import { ref } from 'vue';
  import { ElInput, ElTree } from 'element-plus';
  import { CkTreeContainer, type TreeContainerFilter } from 'ep-container-kit';

  type MenuNode = {
    code: string;
    label: string;
    children?: MenuNode[];
  };

  const treeRef = ref<InstanceType<typeof ElTree>>();

  const nodes = ref<MenuNode[]>([
    {
      code: 'sys',
      label: '系统管理',
      children: [
        { code: 'sys-user', label: '用户管理' },
        { code: 'sys-role', label: '角色管理' },
      ],
    },
    {
      code: 'biz',
      label: '业务中心',
      children: [
        { code: 'biz-order', label: '订单管理' },
        { code: 'biz-goods', label: '商品管理' },
      ],
    },
  ]);

  // 自定义规则：节点名称（node.label）与编码（data.code）都能命中
  const filterMethod: TreeContainerFilter = (value, data, node) => {
    if (!value) {
      return true;
    }

    return (
      String(node.label).includes(value) ||
      String(data.code ?? '').includes(value)
    );
  };

  // filterAuto=false 时容器不自动过滤，由外部用自己的 ref 决定触发时机
  const externalKeyword = ref('');
  const handleExternalInput = (value: string) => {
    treeRef.value?.filter(value);
  };
</script>

<template>
  <!--
    规则由容器给：filterMethod 经插槽的 filter 绑到 el-tree 的 filter-node-method。
    时机由外部控：filterAuto=false，容器搜索框不自动触发，这里改用外部输入框调 ref.filter。
  -->
  <div style="display: flex; flex-direction: column; row-gap: 10px">
    <ElInput
      v-model="externalKeyword"
      placeholder="外部输入框：名称或编码都能搜"
      clearable
      @input="handleExternalInput"
    />

    <CkTreeContainer
      :tree-ref="treeRef"
      :filter-method="filterMethod"
      :filter-auto="false"
      style="height: 260px"
    >
      <template #default="{ filter }">
        <ElTree
          ref="treeRef"
          :data="nodes"
          node-key="code"
          :props="{ label: 'label', children: 'children' }"
          :filter-node-method="filter"
          default-expand-all
        />
      </template>
    </CkTreeContainer>
  </div>
</template>
