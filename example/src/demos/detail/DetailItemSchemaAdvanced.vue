<script setup lang="ts">
  import { h, ref } from 'vue';
  import {
    CkDetailItemSchema,
    type DetailItemItem,
    type DetailItemProps,
  } from 'ep-container-kit';

  type Activity = {
    id: string;
    status: string;
    participants: number;
    description: string;
  };

  const activity = ref<Activity>({
    id: 'ACT-001',
    status: 'ongoing',
    participants: 128,
    description: '这是一个示例活动',
  });

  const statusEnum = {
    ongoing: { label: '进行中', value: 'ongoing' },
    ended: { label: '已结束', value: 'ended' },
  };

  /**
   * 自定义展示文本：prev 是原始值，next 是查找到的项；只返回字符串
   */
  const statusFormatter: DetailItemProps['formatter'] = (prev, next) => {
    const label = typeof next === 'object' && next !== null ? next.label : next;
    return `${String(label)}（${String(prev)}）`;
  };

  const schema: DetailItemItem<Activity>[] = [
    { prop: 'id', label: '活动编号' },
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
      prop: 'participants',
      label: '参与人数',
      // 需要返回 VNode 时用 slots.default
      slots: { default: ({ next }) => h('span', `${String(next)} 人`) },
    },
    // render 自定义整个详情项
    {
      prop: 'description',
      label: '活动描述',
      render: (data) =>
        h(
          'span',
          { style: 'color: var(--el-color-primary)' },
          String(data.description ?? ''),
        ),
    },
    { label: '隐藏字段', hidden: true },
  ];
</script>

<template>
  <CkDetailItemSchema :source="activity" :schema="schema">
    <!-- 自定义编号的显示 -->
    <template #slot_id>
      <span>自定义编号：{{ activity.id }}</span>
    </template>
  </CkDetailItemSchema>
</template>
