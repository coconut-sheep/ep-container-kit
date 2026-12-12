<script setup lang="ts">
  import { computed, h, inject, useAttrs, useSlots } from 'vue';
  import { ElFormItem } from 'element-plus';
  import type { AnyRecord, AnyValue, BaseSlots } from '@ep-container-kit/types';
  import {
    FORM_CONTAINER_PROVIDE_KEYS,
    FORM_CONTAINER_PROVIDER,
    type FormContainerProvideConfig,
  } from './provide';
  import {
    buildPropsDefaultValues,
    buildProviderInject,
    defineProp,
    filterNullishProps,
    handleInjectValue,
    isUndefined,
    omitEntryProps,
    toSizeValue,
  } from '@ep-container-kit/utils';
  import {
    COMPONENT_DEFAULT_PROPS,
    COMPONENT_DEFAULT_PROPS_HOLDER,
    COMPONENT_NAME,
    type FormContainerItem,
    type FormItemProps,
  } from './form-item';
  import { createFormItemComponent, handleFormItemProp } from './utils';

  defineOptions({
    name: COMPONENT_NAME,
    inheritAttrs: false,
  });

  const modelValue = defineModel<AnyValue>({
    default: undefined,
    required: false,
  });

  const props = withDefaults(
    defineProps<FormContainerItem>(),
    COMPONENT_DEFAULT_PROPS_HOLDER,
  );
  const slots = useSlots();
  const attrs = useAttrs();

  const _inject = buildProviderInject<FormContainerProvideConfig>(
    inject,
    FORM_CONTAINER_PROVIDER,
  );

  const defaultProps = buildPropsDefaultValues<FormItemProps>(
    COMPONENT_DEFAULT_PROPS,
  );
  const mergedProps = computed<FormItemProps>(() => {
    const definedProps = filterNullishProps(props);

    // 上层注入的props
    const injectProps = handleInjectValue({
      injectValue: _inject,
      defaultValue: (defaultProps.itemProps ||
        {}) as FormContainerProvideConfig,
      componentValue: (definedProps.itemProps ||
        {}) as FormContainerProvideConfig,
      propList: FORM_CONTAINER_PROVIDE_KEYS.filter((key) => {
        return [
          'labelPosition',
          'labelWidth',
          'itemMinWidth',
          'itemMaxWidth',
        ].includes(key);
      }),
    });

    return {
      ...defaultProps,
      ...definedProps,
      ...defineProp('itemProps', {
        ...defaultProps.itemProps,
        ...injectProps,
        ...definedProps.itemProps,
      }),
    } as FormItemProps;
  });

  /**
   * 组件使用的props配置
   */
  const formItemProps = computed(() => {
    const _class: string[] = [];
    if (mergedProps.value.col) {
      _class.push(`column-${mergedProps.value.col}`);
    }

    // el-form-item组件的props配置
    const _formItemProps = omitEntryProps(mergedProps.value, [
      'type',
      'props',
      'slots',
      'events',
      'component',
      'render',
    ]);

    return {
      class: _class.join(' '),
      ..._formItemProps,
      prop: handleFormItemProp(mergedProps.value, 'prop', defaultProps.prop),
      label: handleFormItemProp(mergedProps.value, 'label', defaultProps.label),
      rules: handleFormItemProp(mergedProps.value, 'rules', defaultProps.rules),
    };
  });

  /**
   * 组件使用的默认插槽
   */
  const defaultSlots = computed(() => {
    const _defaultSlots: BaseSlots = {};

    // 通过配置生成的默认插槽
    const _component = createFormItemComponent(mergedProps.value, modelValue);
    if (_component) {
      _defaultSlots['default'] = () => _component;
    }

    // 使用配置属性提供的默认插槽
    if (mergedProps.value.itemSlots?.default) {
      _defaultSlots['default'] = mergedProps.value.itemSlots.default;
    }

    // 使用模板语法传入的默认插槽
    if (slots.default) {
      _defaultSlots['default'] = slots.default;
    }

    // 使用模板语法传入的默认插槽，在prop值有效时生效
    if (formItemProps.value.prop) {
      const _slotName = `slot_${formItemProps.value.prop}`;
      const _slotContent = slots[_slotName];
      if (_slotContent) {
        _defaultSlots['default'] = _slotContent;
      }
    }

    return _defaultSlots;
  });

  /**
   * v-show效果实现
   * @description visible默认值处理
   */
  const vShowStyle = computed<AnyRecord>(() => {
    const _isVisible = isUndefined(mergedProps.value.visible)
      ? true
      : mergedProps.value.visible;
    return _isVisible ? {} : { display: 'none' };
  });

  /**
   * 表单项的宽度样式
   * @description 根据itemProps.itemMinWidth/itemMaxWidth生成
   */
  const widthStyle = computed<AnyRecord>(() => {
    const itemProps = mergedProps.value.itemProps;
    const result: AnyRecord = {};
    const minWidth = toSizeValue(itemProps?.itemMinWidth);
    if (minWidth) {
      result.minWidth = minWidth;
    }
    const maxWidth = toSizeValue(itemProps?.itemMaxWidth);
    if (maxWidth) {
      result.maxWidth = maxWidth;
    }
    return result;
  });

  /**
   * ElFormItem的style
   */
  const formItemStyle = computed<AnyRecord>(() => {
    return {
      ...vShowStyle.value,
      ...formItemProps.value.itemProps?.style,
      ...widthStyle.value,
    };
  });

  /**
   * ElFormItem的class
   */
  const formItemClass = computed<string>(() => {
    return ['form-item', formItemProps.value.class || ''].join(' ');
  });

  /**
   * ElFormItem的插槽
   * @description 默认插槽 + 其它插槽 + 模板传入的其它插槽
   */
  const formItemSlots = computed<BaseSlots>(() => {
    // 除默认插槽之外的其他插槽
    const _otherSlots = omitEntryProps(mergedProps.value.itemSlots ?? {}, [
      'default',
    ]);
    // 使用模板语法传入的其他插槽
    const _templateOtherSlots = omitEntryProps(slots, ['default']);
    return {
      ...defaultSlots.value,
      ..._otherSlots,
      ..._templateOtherSlots,
    };
  });

  /**
   * 基于ElFormItem组件创建的组件
   * @description 响应值均由上方computed在求值作用域内同步读取，此处仅做最终vnode组装
   */
  const formItemComponent = () => {
    // v-if效果实现
    if (mergedProps.value.hidden) {
      return null;
    }

    // 如果有提供自定义渲染函数，就使用自定义渲染函数
    if (mergedProps.value.itemRender) {
      return mergedProps.value.itemRender(mergedProps.value, modelValue);
    }

    const _formItemProps = omitEntryProps(
      formItemProps.value as FormContainerItem,
      ['col', 'visible', 'hidden', 'itemProps', 'itemSlots', 'itemRender'],
    );

    return h(
      ElFormItem,
      {
        ...attrs,
        ..._formItemProps,
        ...formItemProps.value.itemProps,
        style: formItemStyle.value,
        class: formItemClass.value,
      },
      formItemSlots.value,
    );
  };
</script>

<template>
  <Component :is="formItemComponent" />
</template>

<style scoped lang="scss">
  @use '@ep-container-kit/styles/mixins' as *;

  @include ck-border-box;

  .form-item {
    margin-bottom: 0;
    width: 100%;

    &.nowrap {
      .el-form-item__content {
        flex-wrap: nowrap;
      }
    }

    &.el-form-item--label-top {
      .el-form-item__label {
        margin-bottom: 0;
      }
    }

    .el-form-item__label {
      display: flex;
      align-items: center;
    }

    :deep(.el-input),
    :deep(.el-select),
    :deep(.el-cascader),
    :deep(.el-input-number),
    :deep(.el-date-editor),
    :deep(.el-date-picker) {
      width: 100%;
    }
  }
</style>
