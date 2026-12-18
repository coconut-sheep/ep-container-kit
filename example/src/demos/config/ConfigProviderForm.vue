<script setup lang="ts">
  import { computed, ref } from 'vue';
  import {
    CkConfigProvider,
    CkFormContainer,
    type FormContainerItem,
  } from 'ep-container-kit';

  type ActivityForm = {
    name: string;
    region: string;
    description: string;
  };

  const form = ref<ActivityForm>({ name: '', region: '', description: '' });

  const schema: FormContainerItem<ActivityForm>[] = [
    {
      prop: 'name',
      label: '活动名称',
      type: 'input',
      props: { placeholder: '请输入活动名称' },
    },
    {
      prop: 'region',
      label: '活动区域',
      type: 'input',
      itemProps: { labelWidth: '120px' },
      props: { placeholder: '请输入活动区域' },
    },
    {
      prop: 'description',
      label: '描述',
      type: 'input',
      props: { type: 'textarea', rows: 2 },
    },
  ];

  const sourceJson = computed(() => JSON.stringify(form.value, null, 2));
</script>

<template>
  <!-- 全局配置作用于表单内的所有项 -->
  <CkConfigProvider
    :form-container="{ labelWidth: '88px', labelPosition: 'right' }"
  >
    <div class="config-form">
      <CkFormContainer v-model="form" :schema="schema" vertical />

      <pre class="config-form__source">{{ sourceJson }}</pre>
    </div>
  </CkConfigProvider>
</template>

<style scoped lang="scss">
  .config-form {
    display: flex;
    flex-direction: column;
    row-gap: 16px;
    max-width: 480px;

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
