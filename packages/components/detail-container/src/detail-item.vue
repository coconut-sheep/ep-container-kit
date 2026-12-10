<script setup lang="ts">
  import {
    COMPONENT_DEFAULT_PROPS,
    COMPONENT_DEFAULT_PROPS_HOLDER,
    COMPONENT_NAME,
    ENUM_RAW_ITEM,
    type DetailItemProps,
    type DetailItemSlots,
  } from './detail-item';
  import {
    computed,
    type CSSProperties,
    inject,
    useAttrs,
    useSlots,
  } from 'vue';
  import {
    buildPropsDefaultValues,
    buildProviderInject,
    filterNullishProps,
    handleInjectValue,
    isFunction,
    isUndefined,
    omitEntryProps,
    toSizeValue,
    getEnumValue,
  } from '@ep-container-kit/utils';
  import {
    DETAIL_CONTAINER_PROVIDE_KEY,
    DETAIL_CONTAINER_PROVIDER,
    type DetailContainerProvideConfig,
  } from './provide';
  import type { DictItem, EnumItem } from '@ep-container-kit/types';

  defineOptions({
    name: COMPONENT_NAME,
    inheritAttrs: false,
  });

  defineSlots<DetailItemSlots>();

  const props = withDefaults(
    defineProps<DetailItemProps>(),
    COMPONENT_DEFAULT_PROPS_HOLDER,
  );

  const slots = useSlots();
  const attrs = useAttrs();

  const _inject = buildProviderInject<DetailContainerProvideConfig>(
    inject,
    DETAIL_CONTAINER_PROVIDER,
  );

  const defaultProps = buildPropsDefaultValues<DetailItemProps>(
    COMPONENT_DEFAULT_PROPS,
  );
  const mergedProps = computed<DetailItemProps>(() => {
    const definedProps = filterNullishProps(props);

    return {
      ...defaultProps,
      ...definedProps,
      ...handleInjectValue({
        injectValue: _inject,
        defaultValue: defaultProps,
        componentValue: definedProps,
        propList: DETAIL_CONTAINER_PROVIDE_KEY,
      }),
    };
  });

  const itemClass = computed(() => {
    const result: string[] = [];

    const labelPosition = mergedProps.value.labelPosition;

    if (labelPosition == 'left') {
      result.push('is-label-left');
    } else if (labelPosition == 'right') {
      result.push('is-label-right');
    } else if (labelPosition == 'top') {
      result.push('is-label-top');
    }

    if (mergedProps.value.empty) {
      result.push('is-empty');
    }

    return [...new Set(result)].join(' ');
  });

  const itemValue = computed(() => {
    const _props = mergedProps.value;

    // 如果显式声明为空组件
    if (_props.empty) {
      return '';
    }

    let dicItem: DictItem | undefined = undefined;
    let enumItem: EnumItem | undefined = undefined;

    // 如果有提供合法的dic配置，先获取dicItem
    if (_props.dicCode && _props.dicLoader && isFunction(_props.dicLoader)) {
      const _value = _props.dicLoader(_props.dicCode, _props.value);
      dicItem = _value || undefined;
    }

    // 如果有提供合法的enum配置，先获取enumItem
    if (_props.enumSource) {
      const _value = getEnumValue(
        _props.enumSource,
        _props.value,
        _props.enumValueProp,
      );
      enumItem = _value || undefined;
    }

    // 去掉了formatter的mergedProps配置
    const _filteredProps = omitEntryProps(_props, ['formatter']);
    // 如果有提供合法的formatter配置，尝试执行formatter
    if (_props.formatter && isFunction(_props.formatter)) {
      if (dicItem) {
        return _props.formatter(_props.value, dicItem, _filteredProps);
      }

      if (enumItem) {
        return _props.formatter(_props.value, enumItem, _filteredProps);
      }

      return _props.formatter(_props.value, _props.value, _filteredProps);
    }

    // 如果dic配置可用
    if (dicItem && _props.dicLabelProp) {
      return dicItem[_props.dicLabelProp];
    }

    // 如果enum配置可用
    if (enumItem && _props.enumLabelProp) {
      if (_props.enumLabelProp === ENUM_RAW_ITEM) {
        return enumItem;
      }

      return enumItem[_props.enumLabelProp];
    }

    return _props.value;
  });
  const valueVisible = computed(() => {
    return slots.default || !isUndefined(mergedProps.value.value);
  });
  const valueClass = computed(() => {
    const result: string[] = mergedProps.value.valueClass?.split(' ') || [];

    if (mergedProps.value.valueEllipsis) {
      result.push('is-value-ellipsis');
    }

    return [...new Set(result)].join(' ');
  });

  const labelVisible = computed(() => {
    return slots.label || !isUndefined(mergedProps.value.label);
  });
  const labelClass = computed(() => {
    const result: string[] = mergedProps.value.labelClass?.split(' ') || [];

    if (mergedProps.value.labelWrap) {
      result.push('is-label-wrap');
    }

    return [...new Set(result)].join(' ');
  });
  const labelStyle = computed<CSSProperties>(() => {
    const { labelWidth } = mergedProps.value;

    const result: CSSProperties = {};

    const width = toSizeValue(labelWidth);
    if (width) {
      result.width = width;
    }

    return result;
  });
</script>

<template>
  <div
    v-show="mergedProps.visible"
    class="detail-item"
    v-bind="attrs"
    :class="itemClass"
  >
    <template v-if="!mergedProps.empty">
      <div
        v-if="labelVisible"
        class="detail-item--label"
        :class="labelClass"
        :style="labelStyle"
      >
        <slot name="label" :label="mergedProps.label!">
          {{ mergedProps.label }}
        </slot>
      </div>
      <div v-if="valueVisible" class="detail-item--value" :class="valueClass">
        <slot :next="itemValue" :prev="mergedProps.value">
          {{ itemValue }}
        </slot>
      </div>
    </template>
  </div>
</template>

<style scoped lang="scss">
  @use '@ep-container-kit/styles/mixins' as *;

  @include ck-border-box;

  .detail-item {
    display: flex;

    &.is-label-top {
      flex-direction: column;
      row-gap: 4px;

      .detail-item--label {
        width: 100%;
        justify-content: flex-start;
      }

      .detail-item--value {
        width: 100%;
      }
    }

    &.is-label-left,
    &.is-label-right {
      flex-direction: row;
      align-items: center;
      column-gap: 4px;

      .detail-item--label {
        &::after {
          content: '：';
        }
      }

      .detail-item--value {
        flex: 1;
      }
    }

    &.is-label-left {
      .detail-item--label {
        justify-content: flex-start;
        text-align: left;
      }
    }

    &.is-label-right {
      .detail-item--label {
        justify-content: flex-end;
        text-align: right;
      }
    }

    .detail-item--label {
      // 不能用 display:flex：文本子节点会变成匿名 flex item，
      // text-overflow:ellipsis 对它无效（overflow:hidden 只做硬裁，不显示 ...）
      display: block;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
      width: 80px;
      color: #8c8c8c;

      &.is-label-wrap {
        white-space: normal;
        text-overflow: unset;
        overflow: unset;
        word-break: break-all;
      }
    }

    .detail-item--value {
      word-break: break-all;

      &.is-value-ellipsis {
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
      }
    }
  }
</style>
