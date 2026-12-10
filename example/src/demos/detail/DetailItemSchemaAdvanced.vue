<script setup lang="ts">
  import { h, ref } from 'vue';
  import {
    CkDetailItemSchema,
    type DetailItemItem,
    type DetailItemProps,
  } from 'ep-container-kit';

  type Order = {
    id: string;
    status: string;
    amount: number;
    remark: string;
  };

  const order = ref<Order>({
    id: 'ORD-20261210-001',
    status: 'paid',
    amount: 1280,
    remark: '需要尽快发货',
  });

  const statusEnum = {
    paid: { label: '已支付', value: 'paid' },
    unpaid: { label: '未支付', value: 'unpaid' },
  };

  /**
   * formatter 在字典/枚举查找之后调用
   * @description next 是查找到的 dicItem / enumItem，prev 是原始 value；只返回字符串
   */
  const statusFormatter: DetailItemProps['formatter'] = (prev, next) => {
    const label = typeof next === 'object' && next !== null ? next.label : next;
    return `${String(label)}（${String(prev)}）`;
  };

  const schema: DetailItemItem<Order>[] = [
    { prop: 'id', label: '订单号' },
    {
      prop: 'status',
      label: '状态',
      props: {
        enumSource: statusEnum,
        enumValueProp: 'value',
        enumLabelProp: 'label',
        formatter: statusFormatter,
      },
    },
    {
      prop: 'amount',
      label: '金额',
      // 想返回 VNode 时用 slots.default，而不是 formatter
      slots: { default: ({ next }) => h('span', `¥ ${String(next)}`) },
    },
    // render 优先级仅次于 hidden：命中后不再渲染 DetailItem，连 label 一起接管
    {
      prop: 'remark',
      label: '备注',
      render: (data) =>
        h('span', { style: 'color: var(--el-color-primary)' }, String(data.remark ?? '')),
    },
    { label: '隐藏字段', hidden: true },
  ];
</script>

<template>
  <CkDetailItemSchema :source="order" :schema="schema">
    <!-- slot_${prop} 优先级最高，接管该 prop 对应项的整个渲染 -->
    <template #slot_id>
      <span>订单号由 slot_id 接管：{{ order.id }}</span>
    </template>
  </CkDetailItemSchema>
</template>
