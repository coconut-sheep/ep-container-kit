<script setup lang="ts">
  import {
    CkConfigProvider,
    CkDetailContainer,
    type DetailItemItem,
  } from 'ep-container-kit';

  type Profile = {
    name: string;
    role: string;
    department: string;
    email: string;
  };

  const profile: Profile = {
    name: '白泽',
    role: '前端工程师',
    department: '研发中心',
    email: 'baize@example.com',
  };

  /**
   * labelWidth / labelPosition 取全局注入值
   * @description 最后一项通过 `item.props.labelWidth` 覆盖为 140px，
   * 优先级是「组件值 > 注入值 > 默认值」
   */
  const schema: DetailItemItem<Profile>[] = [
    { prop: 'name', label: '姓名' },
    { prop: 'role', label: '岗位' },
    { prop: 'department', label: '部门' },
    { prop: 'email', label: '邮箱', props: { labelWidth: '140px' } },
  ];
</script>

<template>
  <div class="config-detail">
    <!-- detailContainer 的配置经 CkDetailContainer 转发到内部所有 CkDetailItem -->
    <CkConfigProvider
      :detail-container="{ labelWidth: '96px', labelPosition: 'right' }"
    >
      <CkDetailContainer title="基本信息" :source="profile" :schema="schema" />
    </CkConfigProvider>

    <p class="config-detail__hint">
      注入的
      <code>labelWidth: 96px</code>
      与
      <code>labelPosition: right</code>
      作用于所有项；仅「邮箱」一项在
      <code>item.props</code>
      中把
      <code>labelWidth</code>
      覆盖为
      <code>140px</code>
      —— 同一张详情页里能同时看到注入值与组件值的胜负。
    </p>
  </div>
</template>

<style scoped lang="scss">
  .config-detail {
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
