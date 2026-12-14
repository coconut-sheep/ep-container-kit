<script setup lang="ts">
  import { computed, type CSSProperties, useAttrs, useSlots } from 'vue';
  import { ElIcon } from 'element-plus';
  import { ArrowLeft } from '@element-plus/icons-vue';
  import {
    buildPropsDefaultValues,
    filterNullishProps,
    toSizeValue,
  } from '@ep-container-kit/utils';
  import {
    COMPONENT_DEFAULT_PROPS,
    COMPONENT_DEFAULT_PROPS_HOLDER,
    COMPONENT_NAME,
    type PageContentEmitsTuple,
    type PageContentProps,
  } from './page-content';

  defineOptions({
    name: COMPONENT_NAME,
    inheritAttrs: false,
  });

  const props = withDefaults(
    defineProps<PageContentProps>(),
    COMPONENT_DEFAULT_PROPS_HOLDER,
  );
  const emits = defineEmits<PageContentEmitsTuple>();
  const slots = useSlots();
  const attrs = useAttrs();

  const defaultProps = buildPropsDefaultValues<PageContentProps>(
    COMPONENT_DEFAULT_PROPS,
  );
  const mergedProps = computed<PageContentProps>(() => {
    const definedProps = filterNullishProps(props);
    return {
      ...defaultProps,
      ...definedProps,
    };
  });

  const contentClass = computed(() => {
    const result: string[] = [];
    if (mergedProps.value.transparent) {
      result.push('page-content--transparent');
    }

    return [...new Set(result)].join(' ');
  });

  const contentStyle = computed<CSSProperties>(() => {
    const result: CSSProperties = {};

    if (mergedProps.value.fullHeight) {
      result.height = '100%';
    } else {
      const height = toSizeValue(mergedProps.value.height);
      if (height) {
        result.height = height;
      }
    }

    const width = toSizeValue(mergedProps.value.width);
    if (width) {
      result.width = width;
    }

    return result;
  });

  const handleBackClick = () => {
    emits('backClick');
  };
</script>

<template>
  <div
    class="page-content"
    v-bind="attrs"
    :class="contentClass"
    :style="contentStyle"
  >
    <div
      v-if="slots.header || mergedProps.title || mergedProps.showBack"
      class="page-content--header"
    >
      <div
        v-if="mergedProps.title || mergedProps.showBack"
        class="header-title"
      >
        <span
          v-if="showBack"
          class="header-back"
          role="button"
          tabindex="0"
          aria-label="返回"
          @click="handleBackClick"
          @keydown.enter="handleBackClick"
        >
          <slot name="back-icon">
            <el-icon size="22px">
              <ArrowLeft />
            </el-icon>
          </slot>
        </span>
        <span class="header-title-text">{{ mergedProps.title }}</span>
      </div>
      <slot name="header" />
    </div>
    <div v-if="slots.default" class="page-content--body" :class="bodyClass">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
  @use '@ep-container-kit/styles/mixins' as *;

  @include ck-border-box;

  .page-content {
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 12px;
    row-gap: 12px;
    border-radius: 12px;
    background: var(--el-bg-color, #ffffff);
    box-shadow: var(--el-box-shadow);

    &.page-content--transparent {
      background: transparent;
    }

    .page-content--header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      position: relative;
      min-width: 0;
      min-height: 0;
      column-gap: 12px;
      border-radius: 8px;

      .header-title {
        display: flex;
        align-items: center;
        column-gap: 4px;
        max-width: 40%;
        min-width: 0;
        font-size: 18px;
        font-weight: 700;
        color: var(--el-text-color-primary, #303133);

        .header-back {
          display: flex;
          align-items: center;
          justify-content: center;
          width: fit-content;
          cursor: pointer;

          &:hover {
            color: var(--el-color-primary, #409eff);
          }

          &:focus-visible {
            outline: 2px solid var(--el-color-primary, #409eff);
            outline-offset: 2px;
          }
        }

        .header-title-text {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }

    .page-content--body {
      display: flex;
      flex: 1;
      min-height: 0;
      overflow: auto;
    }
  }
</style>
