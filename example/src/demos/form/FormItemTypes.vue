<script setup lang="ts">
  import { computed, h, ref } from 'vue';
  import { ElCheckbox, ElOption, ElRadio } from 'element-plus';
  import { CkFormContainer, type FormContainerItem } from 'ep-container-kit';

  type SettingForm = {
    region: string;
    gender: string;
    resources: string[];
    birthday: string;
    workTime: string;
    weight: number;
    notify: boolean;
    themeColor: string;
  };

  const form = ref<SettingForm>({
    region: '',
    gender: 'male',
    resources: [],
    birthday: '',
    workTime: '',
    weight: 50,
    notify: true,
    themeColor: '#409eff',
  });

  const REGION_OPTIONS = [
    { label: '区域一', value: 'shanghai' },
    { label: '区域二', value: 'beijing' },
    { label: '区域三', value: 'guangzhou' },
  ];

  // 各类内置 type 的写法
  const schema: FormContainerItem<SettingForm>[] = [
    {
      prop: 'region',
      label: '活动区域',
      type: 'select',
      col: 12,
      props: { placeholder: '请选择活动区域' },
      slots: {
        default: () => {
          return REGION_OPTIONS.map((item) => {
            return h(ElOption, {
              key: item.value,
              label: item.label,
              value: item.value,
            });
          });
        },
      },
    },
    {
      prop: 'gender',
      label: '性别',
      type: 'radioGroup',
      col: 12,
      slots: {
        default: () => {
          return [
            { label: '男', value: 'male' },
            { label: '女', value: 'female' },
          ].map((item) => {
            return h(ElRadio, { key: item.value, value: item.value }, () => {
              return item.label;
            });
          });
        },
      },
    },
    {
      prop: 'resources',
      label: '活动资源',
      type: 'checkboxGroup',
      col: 24,
      slots: {
        default: () => {
          return ['资源一', '资源二', '资源三'].map((item) => {
            return h(ElCheckbox, { key: item, value: item }, () => {
              return item;
            });
          });
        },
      },
    },
    {
      prop: 'birthday',
      label: '生日',
      type: 'datePicker',
      col: 12,
      props: {
        type: 'date',
        valueFormat: 'YYYY-MM-DD',
        placeholder: '选择日期',
      },
    },
    {
      prop: 'workTime',
      label: '上班时间',
      type: 'timePicker',
      col: 12,
      props: { valueFormat: 'HH:mm', placeholder: '选择时间' },
    },
    {
      prop: 'weight',
      label: '权重',
      type: 'slider',
      col: 12,
    },
    {
      prop: 'themeColor',
      label: '主题色',
      type: 'colorPicker',
      col: 12,
    },
    {
      prop: 'notify',
      label: '接收通知',
      type: 'switch',
      col: 12,
    },
  ];

  const sourceJson = computed(() => JSON.stringify(form.value, null, 2));
</script>

<template>
  <div class="form-types">
    <CkFormContainer v-model="form" :schema="schema" vertical />
    <pre class="form-types__source">{{ sourceJson }}</pre>
  </div>
</template>

<style scoped lang="scss">
  .form-types {
    display: flex;
    flex-direction: column;
    row-gap: 16px;

    &__source {
      margin: 0;
      padding: 12px;
      font-family: var(--el-font-family-mono, monospace);
      font-size: 12px;
      line-height: 1.7;
      color: var(--el-text-color-regular);
      background: var(--el-fill-color-lighter);
      border-radius: 8px;
    }
  }
</style>
