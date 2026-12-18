<script setup lang="ts">
  import { ref } from 'vue';
  import { ElInput, ElRate } from 'element-plus';
  import { CkFormContainer, type FormContainerItem } from 'ep-container-kit';

  type SlotForm = {
    keyword: string;
    score: number;
    tags: string;
  };

  const form = ref<SlotForm>({ keyword: '', score: 3, tags: '' });

  const schema: FormContainerItem<SlotForm>[] = [
    {
      prop: 'keyword',
      label: '关键字',
      type: 'input',
      props: { placeholder: '请输入关键字' },
    },
    {
      prop: 'score',
      label: '评分',
      type: 'slider',
    },
    {
      prop: 'tags',
      label: '标签',
      type: 'input',
      props: { placeholder: '请输入标签' },
    },
  ];
</script>

<template>
  <CkFormContainer v-model="form" :schema="schema" vertical>
    <!-- 自定义关键字与评分的控件 -->
    <template #slot_keyword>
      <ElInput v-model="form.keyword" placeholder="搜索关键字">
        <template #prepend>搜索</template>
      </ElInput>
    </template>

    <template #slot_score>
      <ElRate v-model="form.score" />
    </template>
  </CkFormContainer>
</template>
