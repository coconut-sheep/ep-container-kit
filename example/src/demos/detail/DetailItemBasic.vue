<script setup lang="ts">
  import { CkDetailItem, ENUM_RAW_ITEM } from 'ep-container-kit';
  import type { DictItem, EnumItem } from 'ep-container-kit';

  /**
   * 枚举数据源
   * @description key 用于匹配 value，项内的 label 用于显示
   */
  const statusEnum: Record<string, EnumItem> = {
    enabled: { label: '启用', value: 'enabled', color: 'green' },
    disabled: { label: '停用', value: 'disabled', color: 'gray' },
  };

  /**
   * 字典加载方法
   * @description 只负责按字典编码和值找到字典项，不负责取 label
   */
  const dicLoader = (dicCode: string, value: unknown): DictItem => {
    const dict: Record<string, DictItem> = {
      male: { label: '男', value: 'male' },
      female: { label: '女', value: 'female' },
    };
    return dict[value as string] || { label: String(value), value };
  };
</script>

<template>
  <div class="detail-item-basic">
    <CkDetailItem label="姓名" value="白泽" />

    <CkDetailItem
      label="状态"
      value="enabled"
      :enum-source="statusEnum"
      enum-value-prop="value"
      enum-label-prop="label"
    />

    <CkDetailItem
      label="原始枚举项"
      value="disabled"
      :enum-source="statusEnum"
      :enum-label-prop="ENUM_RAW_ITEM"
    />

    <CkDetailItem
      label="性别"
      value="male"
      dic-code="gender"
      :dic-loader="dicLoader"
      dic-label-prop="label"
    />

    <CkDetailItem label="空容器" empty />
  </div>
</template>

<style scoped lang="scss">
  .detail-item-basic {
    display: flex;
    flex-direction: column;
    row-gap: 10px;
    max-width: 420px;
  }
</style>
