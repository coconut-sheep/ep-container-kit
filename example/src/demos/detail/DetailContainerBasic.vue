<script setup lang="ts">
  import { CkDetailContainer, type DetailItemItem } from 'ep-container-kit';

  type Profile = {
    name: string;
    age: number;
    role: string;
    department: string;
    email: string;
    phone: string;
  };

  const profile: Profile = {
    name: '白泽',
    age: 28,
    role: '前端工程师',
    department: '研发中心',
    email: 'baize@example.com',
    phone: '138-0000-0000',
  };

  /**
   * 用 schema 描述要展示的键值对
   * @description prop 指向数据源的同名属性；label 省略时由 attrs 或注入值补齐
   * @description limit 控制每行列数，vertical 切换为纵向排列
   */
  const schema: DetailItemItem<Profile>[] = [
    { prop: 'name', label: '姓名' },
    { prop: 'age', label: '年龄' },
    { prop: 'role', label: '岗位' },
    { prop: 'department', label: '部门' },
    { prop: 'email', label: '邮箱' },
    { prop: 'phone', label: '手机号' },
  ];
</script>

<template>
  <CkDetailContainer
    title="基本信息"
    :limit="2"
    :column-gap="24"
    :source="profile"
    :schema="schema"
  />
</template>
