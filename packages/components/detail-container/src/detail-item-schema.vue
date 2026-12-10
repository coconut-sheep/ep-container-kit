<script setup lang="ts" generic="T extends AnyRecord = AnyRecord">
  import {
    COMPONENT_DEFAULT_PROPS,
    COMPONENT_DEFAULT_PROPS_HOLDER,
    COMPONENT_NAME,
    type DetailItemSchemaProps,
    type DetailItemSchemaSlots,
  } from './detail-item-schema';
  import type { AnyRecord } from '@ep-container-kit/types';
  import { computed, h, inject, provide, useAttrs, useSlots } from 'vue';
  import {
    buildPropsDefaultValues,
    buildProviderInject,
    filterNullishProps,
    handleInjectValue,
    handleProvideValue,
    hasProp,
    isFunction,
    isUndefined,
    pickEntryProps,
  } from '@ep-container-kit/utils';
  import {
    DETAIL_CONTAINER_PROVIDE_KEY,
    DETAIL_CONTAINER_PROVIDER,
    type DetailContainerProvideConfig,
  } from './provide';
  import type { DetailItemItem, DetailItemProps } from './detail-item';
  import DetailItem from './detail-item.vue';

  defineOptions({
    name: COMPONENT_NAME,
    inheritAttrs: false,
  });

  defineSlots<DetailItemSchemaSlots>();

  const props = withDefaults(
    defineProps<DetailItemSchemaProps<T>>(),
    COMPONENT_DEFAULT_PROPS_HOLDER,
  );

  const attrs = useAttrs();
  const slots = useSlots();

  const _inject = buildProviderInject<DetailContainerProvideConfig>(
    inject,
    DETAIL_CONTAINER_PROVIDER,
  );

  const defaultProps = buildPropsDefaultValues<DetailItemSchemaProps<T>>(
    COMPONENT_DEFAULT_PROPS,
  );
  const mergedProps = computed<DetailItemSchemaProps<T>>(() => {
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

  provide(
    DETAIL_CONTAINER_PROVIDER,
    handleProvideValue(() => mergedProps.value, DETAIL_CONTAINER_PROVIDE_KEY),
  );

  const _filterSchema = (schema: DetailItemSchemaProps<T>['schema']) => {
    return schema.filter((item) => {
      if (!item) {
        return false;
      }

      // 空配置对象
      if (!Object.keys(item).length) {
        return false;
      }

      // 显式隐藏
      return !item.hidden;
    });
  };
  const _handleItemValue = (item: DetailItemItem<T>) => {
    const _props = item.props || {};

    // props中显式配置了value
    if (!isUndefined(_props.value)) {
      return _props.value;
    }

    // item未配置prop或prop为空字符串
    if (!item.prop) {
      return undefined;
    }

    const source = mergedProps.value.source || {};
    // 指定的prop存在
    if (hasProp(source, item.prop)) {
      return source[item.prop];
    }

    return undefined;
  };
  const _handleItemLabel = (item: DetailItemItem<T>) => {
    const _props = item.props || {};

    // props中显式配置了label
    if (!isUndefined(_props.label)) {
      return _props.label;
    }

    // item配置了label
    if (!isUndefined(item.label)) {
      return item.label;
    }

    return undefined;
  };

  const renderContent = () => {
    const _source = mergedProps.value.source || ({} as T);

    return _filterSchema(mergedProps.value.schema).map((item) => {
      if (item.render) {
        return item.render(
          _source,
          {
            ...(item.props || {}),
            label: _handleItemLabel(item),
            value: _handleItemValue(item),
          },
          pickEntryProps(mergedProps.value, DETAIL_CONTAINER_PROVIDE_KEY),
        );
      }

      if (item.prop) {
        const _slotKey = `slot_${item.prop.toString()}`;
        const _slotContent = slots[_slotKey];
        if (_slotContent && isFunction(_slotContent)) {
          return _slotContent();
        }
      }

      const _itemProps: DetailItemProps = {
        ...pickEntryProps(mergedProps.value, DETAIL_CONTAINER_PROVIDE_KEY),
        ...(item.props || {}),
        label: _handleItemLabel(item),
        value: _handleItemValue(item),
      };

      return h(
        DetailItem,
        {
          ..._itemProps,
          ...attrs,
        },
        item.slots,
      );
    });
  };
</script>

<template>
  <Component :is="renderContent" />
</template>

<style scoped lang="scss"></style>
