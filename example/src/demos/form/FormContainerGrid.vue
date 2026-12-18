<script setup lang="ts">
  import { ref } from 'vue';
  import { CkFormContainer, type FormContainerItem } from 'ep-container-kit';

  type QueryForm = {
    name: string;
    region: string;
    type: string;
    date: string;
    pageSize: number;
  };

  const form = ref<QueryForm>({
    name: '',
    region: '',
    type: '',
    date: '',
    pageSize: 20,
  });

  // 横向表单 + 栅格，col 表示占 24 栅格中的几列
  const schema: FormContainerItem<QueryForm>[] = [
    {
      prop: 'name',
      label: '活动名称',
      type: 'input',
      col: 12,
      props: { placeholder: '请输入活动名称' },
    },
    {
      prop: 'region',
      label: '活动区域',
      type: 'select',
      col: 12,
      props: {
        placeholder: '全部',
        options: [
          { label: '区域一', value: 'shanghai' },
          { label: '区域二', value: 'beijing' },
        ],
      },
    },
    {
      prop: 'type',
      label: '活动形式',
      type: 'input',
      col: 8,
      props: { placeholder: '请输入活动形式' },
    },
    {
      prop: 'date',
      label: '活动时间',
      type: 'datePicker',
      col: 8,
      props: {
        type: 'date',
        valueFormat: 'YYYY-MM-DD',
        placeholder: '选择日期',
      },
    },
    {
      prop: 'pageSize',
      label: '每页条数',
      type: 'inputNumber',
      col: 8,
      props: { min: 10, max: 100, step: 10 },
    },
  ];
</script>

<template>
  <CkFormContainer
    v-model="form"
    :schema="schema"
    label-width="96px"
    item-min-width="240"
  />
</template>
