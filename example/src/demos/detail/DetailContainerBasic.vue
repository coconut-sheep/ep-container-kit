<script setup lang="ts">
  import { CkDetailContainer, type DetailItemItem } from 'ep-container-kit';

  type Profile = {
    name: string;
    age: number;
    role: string;
    address: string;
    email: string;
    phone: string;
  };

  const profile: Profile = {
    name: 'Tom',
    age: 28,
    role: '前端工程师',
    address: 'No. 189, Grove St, Los Angeles',
    email: 'tom@example.com',
    phone: '138-0000-0000',
  };

  // 用 schema 描述要展示的键值对
  const schema: DetailItemItem<Profile>[] = [
    { prop: 'name', label: '姓名' },
    { prop: 'age', label: '年龄' },
    { prop: 'role', label: '岗位' },
    { prop: 'address', label: '地址' },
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
