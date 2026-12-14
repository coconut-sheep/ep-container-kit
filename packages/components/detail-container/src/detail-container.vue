<script setup lang="ts" generic="T extends AnyRecord = AnyRecord">
  import {
    COMPONENT_DEFAULT_PROPS,
    COMPONENT_DEFAULT_PROPS_HOLDER,
    COMPONENT_NAME,
    type DetailContainerProps,
    type DetailContainerSlots,
  } from './detail-container';
  import type { AnyRecord } from '@ep-container-kit/types';
  import {
    computed,
    type CSSProperties,
    inject,
    provide,
    ref,
    useAttrs,
    useSlots,
    watchEffect,
  } from 'vue';
  import {
    buildPropsDefaultValues,
    buildProviderInject,
    filterNullishProps,
    handleInjectValue,
    handleProvideValue,
    toSizeValue,
  } from '@ep-container-kit/utils';
  import {
    DETAIL_CONTAINER_PROVIDE_KEY,
    DETAIL_CONTAINER_PROVIDER,
    type DetailContainerProvideConfig,
  } from './provide';
  import DetailItemSchema from './detail-item-schema.vue';

  defineOptions({
    name: COMPONENT_NAME,
    inheritAttrs: false,
  });

  defineSlots<DetailContainerSlots>();

  const props = withDefaults(
    defineProps<DetailContainerProps<T>>(),
    COMPONENT_DEFAULT_PROPS_HOLDER,
  );

  const slots = useSlots();
  const attrs = useAttrs();

  const _inject = buildProviderInject<DetailContainerProvideConfig>(
    inject,
    DETAIL_CONTAINER_PROVIDER,
  );

  const defaultProps = buildPropsDefaultValues<DetailContainerProps<T>>(
    COMPONENT_DEFAULT_PROPS,
  );
  const mergedProps = computed<DetailContainerProps<T>>(() => {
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

  const containerStyle = computed<CSSProperties>(() => {
    const result: CSSProperties = {};

    const width = toSizeValue(mergedProps.value.width);
    if (width) {
      result.width = width;
    }

    const height = toSizeValue(mergedProps.value.height);
    if (height) {
      result.height = height;
    }

    const maxHeight = toSizeValue(mergedProps.value.maxHeight);
    if (maxHeight) {
      result.maxHeight = maxHeight;
    }

    return result;
  });

  const contentRef = ref<HTMLElement | null>(null);
  const handleLimit = () => {
    if (mergedProps.value.vertical) {
      return 1;
    }

    if (mergedProps.value.limit === 0) {
      return 0;
    }

    return mergedProps.value.limit!;
  };
  const initChildrenWidth = () => {
    const limit = handleLimit();

    const columnGap = toSizeValue(mergedProps.value.columnGap);
    contentRef.value?.style.setProperty('--flex-column-gap', columnGap);

    if (limit < 0) {
      return;
    }

    // 单行子元素数量不受限，宽度自适应
    if (limit === 0) {
      contentRef.value?.style.setProperty('--children-width', 'fit-content');
      return;
    }

    if (limit === 1) {
      contentRef.value?.style.setProperty('--children-width', '100%');
      contentRef.value?.style.setProperty('--flex-column-gap', '0px');
      return;
    }

    contentRef.value?.style.setProperty(
      '--children-width',
      `calc(100% / ${limit} - ${columnGap})`,
    );
  };

  // flush: 'post' 保证首次及后续更新都在 DOM 挂载后执行，contentRef 此时已有值
  watchEffect(initChildrenWidth, { flush: 'post' });

  const contentClass = computed(() => {
    const result = mergedProps.value.contentClass?.split(' ') || [];
    if (mergedProps.value.vertical) {
      result.push('is-vertical');
    }
    if (mergedProps.value.contentFull) {
      result.push('is-full');
    }

    return [...new Set(result)].join(' ');
  });

  const contentStyle = computed<CSSProperties>(() => {
    const result: CSSProperties = {};
    const rowGap = toSizeValue(mergedProps.value.rowGap);
    if (rowGap) {
      result.rowGap = rowGap;
    }

    const columnGap = toSizeValue(mergedProps.value.columnGap);
    if (columnGap) {
      result.columnGap = columnGap;
    }

    return result;
  });
</script>

<template>
  <div class="detail-container" v-bind="attrs" :style="containerStyle">
    <div
      v-if="mergedProps.title || slots.header"
      class="detail-container--header title-left-border"
      :class="mergedProps.titleClass"
    >
      <slot name="header" :title="mergedProps.title">
        {{ mergedProps.title }}
      </slot>
    </div>
    <div
      ref="contentRef"
      class="detail-container--content"
      :class="contentClass"
      :style="contentStyle"
    >
      <slot>
        <detail-item-schema
          :source="mergedProps.source"
          :schema="mergedProps.schema"
        />
      </slot>
    </div>
    <div
      v-if="slots.footer"
      class="detail-container--footer"
      :class="mergedProps.footerClass"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped lang="scss">
  @use '@ep-container-kit/styles/mixins' as *;

  @include ck-border-box;

  .detail-container {
    display: flex;
    width: 100%;
    flex-direction: column;
    position: relative;

    .detail-container--header {
      display: flex;
      font-weight: bolder;
    }

    .detail-container--content {
      --children-width: 0;
      --flex-column-gap: 0;

      display: flex;
      flex-wrap: wrap;
      align-content: flex-start;
      flex-direction: row;
      height: fit-content;
      width: 100%;
      padding: 10px;

      &.is-full {
        padding: 0;
      }

      &.is-vertical {
        flex-direction: column;
      }

      & > * {
        width: var(--children-width);
      }
    }

    .detail-container--footer {
      display: flex;
    }
  }
</style>
