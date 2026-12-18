# ep-container-kit

> 基于 [Element Plus](https://element-plus.org/) 的 **Schema 驱动**容器组件库。
>
> 用一份数据描述界面，容器负责布局、取值、校验与全局配置下发。

| 版本    | Vue     | Element Plus | Node.js（仅开发本仓库） | License |
| ------- | ------- | ------------ | ----------------------- | ------- |
| `0.2.0` | `>=3.4` | `>=2.7`      | `^22.18 \|\| >=24.12`   | MIT     |

`vue`、`element-plus`、`@element-plus/icons-vue` 均为 peerDependencies，需由宿主安装。其中 `@element-plus/icons-vue` 虽是 Element Plus 自身的依赖，但 pnpm 不会把它提升到宿主 `node_modules` 顶层，不显式安装会在加载本库时抛 `ERR_MODULE_NOT_FOUND`。

---

## 文档导航

这份 README 同时面向两类读者：

| 你是……                             | 建议阅读顺序                                                                                                      |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **使用者**：在自己的项目里用这个库 | [快速开始](#1-快速开始) → [核心约定](#2-核心约定) → [组件文档](#3-组件总览) → [使用 FAQ](#12-使用-faq)            |
| **开发者**：维护或扩展这个库       | [仓库结构](#1-仓库结构) → [架构与约定](#2-架构与约定) → [本地开发](#3-本地开发) → [关键实现决策](#5-关键实现决策) |

### 目录

**第一部分 · 使用指南**

1. [快速开始](#1-快速开始)
2. [核心约定](#2-核心约定)
3. [组件总览](#3-组件总览)
4. [CkConfigProvider：全局配置](#4-ckconfigprovider全局配置)
5. [表单：Form](#5-表单form)
6. [页面骨架：Page](#6-页面骨架page)
7. [表格：Table](#7-表格table)
8. [详情：Detail](#8-详情detail)
9. [分页：Pagination](#9-分页pagination)
10. [树：Tree](#10-树tree)
11. [工具函数与类型](#11-工具函数与类型)
12. [使用 FAQ](#12-使用-faq)

**第二部分 · 开发指南**

1. [仓库结构](#1-仓库结构)
2. [架构与约定](#2-架构与约定)
3. [本地开发](#3-本地开发)
4. [构建与发布](#4-构建与发布)
5. [关键实现决策](#5-关键实现决策)
6. [开发 FAQ](#6-开发-faq)

**其他**

- [路线图](#路线图)
- [贡献](#贡献)
- [许可证](#许可证)
- [声明](#声明)

---

# 第一部分 · 使用指南

## 1. 快速开始

### 安装

```bash
pnpm add ep-container-kit element-plus @element-plus/icons-vue
# npm install ep-container-kit element-plus @element-plus/icons-vue
# yarn add ep-container-kit element-plus @element-plus/icons-vue
```

### 全量引入

```ts
// main.ts
import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';

import EpContainerKit from 'ep-container-kit';
import 'ep-container-kit/dist/index.css';

import App from './App.vue';

const app = createApp(App);
app.use(ElementPlus);
app.use(EpContainerKit);
app.mount('#app');
```

### 按需引入

产物为 ESM，未使用的组件会被 Tree Shaking 移除：

```ts
import { CkFormContainer, CkFormItem } from 'ep-container-kit';
import 'ep-container-kit/dist/index.css';
```

### 单组件注册

注册名取自组件自身的 `name`（统一带 `Ck` 前缀）：

```ts
import { CkFormContainer } from 'ep-container-kit';

app.use(CkFormContainer); // 等价于 app.component('CkFormContainer', CkFormContainer)
```

### 样式产物

| 文件             | 内容                                                                            |
| ---------------- | ------------------------------------------------------------------------------- |
| `dist/index.css` | 组件样式 + 布局工具类（`column-*`、`flex-*`、`gap-*`、`margin-*` 等）+ 过渡动画 |

目前所有模块样式仍为单文件，尚未按模块拆分。

> `col` 占列依赖 `index.css` 中的 `column-N` 工具类，务必引入样式，否则占列布局不生效。

---

## 2. 核心约定

这一节是理解所有组件的公共基础。组件章节中不再重复解释这些规则。

### 2.1 Schema 驱动

Schema 只收录高频变化的配置；原生属性通过 `props` 原样透传给内部控件，避免 schema 无限膨胀。

```ts
import type { FormContainerItem } from 'ep-container-kit';

type UserForm = {
  username: string;
  age: number;
  enabled: boolean;
};

const schema: FormContainerItem<UserForm>[] = [
  {
    prop: 'username',
    label: '用户名',
    type: 'input',
    col: 12,
    props: { placeholder: '请输入用户名' },
    rules: [{ required: true, message: '用户名不能为空', trigger: 'blur' }],
  },
  {
    prop: 'age',
    label: '年龄',
    type: 'inputNumber',
    col: 12,
    props: { min: 0, max: 150 },
  },
  { prop: 'enabled', label: '是否启用', type: 'switch' },
];
```

`FormContainerItem<T>` 是判别联合，`prop` 被约束为业务数据类型的键；写错字段名或 `type` 会在编译期报错。`type` 写错时该成员坍缩到 `FormItemAny`，其 `type` 字段为 `never`。

内置控件类型：

| `type`         | 对应组件         | `type`              | 对应组件          |
| -------------- | ---------------- | ------------------- | ----------------- |
| `input`        | `ElInput`        | `radioGroup`        | `ElRadioGroup`    |
| `inputNumber`  | `ElInputNumber`  | `checkbox`          | `ElCheckbox`      |
| `inputTags`    | `ElInputTag`     | `checkboxGroup`     | `ElCheckboxGroup` |
| `autoComplete` | `ElAutocomplete` | `datePicker`        | `ElDatePicker`    |
| `select`       | `ElSelect`       | `timeSelect`        | `ElTimeSelect`    |
| `treeSelect`   | `ElTreeSelect`   | `timePicker`        | `ElTimePicker`    |
| `radio`        | `ElRadio`        | `switch`            | `ElSwitch`        |
| `slider`       | `ElSlider`       | `colorPicker`       | `ElColorPicker`   |
| `cascader`     | `ElCascader`     | `custom` / `render` | 自定义            |

动态显隐用布尔表达：

- `hidden`：等价于 `v-if`，彻底移除节点
- `visible`：等价于 `v-show`，仅隐藏样式
- 更复杂的场景用 `render` / `itemRender` 接管

### 2.2 三级配置优先级

所有支持全局配置的组件都遵守同一条优先级：

```text
组件显式传入 > CkConfigProvider 注入 > 组件默认值
```

局部要改回某个值，直接在组件或 schema 项上重写即可，不必绕开 `CkConfigProvider`。

### 2.3 属性透传

所有库组件都显式设置 `inheritAttrs: false`，通过 `const attrs = useAttrs()` 取得未声明属性，再手动绑定到根节点（或内部目标元素）。

为什么这么做：

- 动态根节点（如 `CkFormItem` / `CkFormItemSchema`）没有天然透传目标，必须手动决定落到哪个元素。
- `CkFormContainer` 的 `$attrs` 可能混着 `:model` 这类与内部绑定重名的属性，自动继承的合并顺序由 Vue 运行时决定；手动绑定才能保证数据源始终以 `v-model` 为准。
- 手动绑定后，`class`、事件、原生属性仍然会落到根节点，行为与直接写 Element Plus 一致。

普通元素根节点统一写成：

```vue
<div class="xxx" v-bind="attrs" :style="computedStyle">
```

`v-bind="attrs"` 放在静态 `class` 之后、动态 `:class` / `:style` 之前，与 Element Plus 的属性合并习惯一致。

### 2.4 默认值与布尔占位

`withDefaults` 的第二个参数要求：原始类型可以写裸值，**对象与数组必须写成工厂函数**。裸对象默认值会被所有组件实例共享，实例 A 改了它，实例 B 也会看到。

库里用两个类型表达这件事：

| 类型                        | 用途                                               | 约束                              |
| --------------------------- | -------------------------------------------------- | --------------------------------- |
| `BaseDefaultPropsSource<T>` | 默认值的「源形态」，交给 `buildPropsDefaultValues` | 对象/数组必须是工厂，原始值用裸值 |
| `BaseDefaultPropsHolder<T>` | 给 `withDefaults` 的占位表                         | 只允许写 `undefined`              |

对应两个常量：

| 常量                             | 类型                        | 交给谁                                             | 求值时机               |
| -------------------------------- | --------------------------- | -------------------------------------------------- | ---------------------- |
| `COMPONENT_DEFAULT_PROPS_HOLDER` | `BaseDefaultPropsHolder<T>` | `withDefaults` 第二参数                            | Vue 对每个实例调用工厂 |
| `COMPONENT_DEFAULT_PROPS`        | `BaseDefaultPropsSource<T>` | 组件 `setup` 顶层调 `buildPropsDefaultValues(...)` | 每个实例各求值一次     |

**`COMPONENT_DEFAULT_PROPS` 不能在模块顶层求值**，否则工厂只跑一次，结果成为跨实例共享的单例。

```ts
// src/xxx.ts
export const COMPONENT_DEFAULT_PROPS: BaseDefaultPropsSource<XxxProps> = {
  rules: () => [], // 工厂原样保留，此处不求值
};

// src/xxx.vue
const defaultProps = buildPropsDefaultValues<XxxProps>(COMPONENT_DEFAULT_PROPS);
```

布尔 prop 还有一个坑：Vue 会把「没传且没有 default」的布尔 prop 填成 `false`，于是「调用方没传」和「调用方传了 `false`」在组件里无法区分，前者会盖掉默认值或上层注入值。

`COMPONENT_DEFAULT_PROPS_HOLDER` 正是给这类 prop 显式写 `default: undefined`：没传入时保持 `undefined`，被 `filterNullishProps` 过滤掉；传 `false` 时才真正覆盖。

### 2.5 样式边界

`dist/index.css` **不含任何全局选择器**（没有 `*` / `html` / `body` 规则），只声明组件类名与 `[data-v-xxx]` 属性选择器。这与 Element Plus 一致——后者同样不做全局重置。

原因：`* { box-sizing: border-box }` 会静默改变宿主既有布局。宿主里写了 `width: 100px; padding: 10px` 期待占 120px 的元素，引入组件库后会变成 100px；`*` 的特异性为 0，还会命中第三方组件，胜负取决于样式加载顺序，极难定位。

组件的盒模型由 `ck-border-box` mixin 提供，编译成属性选择器而非通配符：

```scss
<style scoped lang="scss">
  @use '@ep-container-kit/styles/mixins' as *;

  @include ck-border-box;

  .page-content {
    height: 100%;
    padding: 18px;
  }
</style>
```

```css
[data-v-a06c0e8a],
[data-v-a06c0e8a]::before,
[data-v-a06c0e8a]::after {
  box-sizing: border-box;
}
```

宿主侧仍建议自行声明 `border-box`，它只影响布局工具类：

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

缺少它时组件自身不受影响，但 `width-50` 这类百分比工具类叠加 `padding` 后会在 `content-box` 下溢出容器。

页面容器的底色与描边全部走 Element Plus 主题变量，不读取宿主自定义变量：

| 用途     | 变量                        |
| -------- | --------------------------- |
| 页面底色 | `--el-bg-color-page`        |
| 标题栏底 | `--el-bg-color`             |
| 描边     | `--el-border-color-lighter` |
| 文字     | `--el-text-color-primary`   |
| 返回高亮 | `--el-color-primary`        |

---

## 3. 组件总览

| 组件                  | 说明                                                                                            |
| --------------------- | ----------------------------------------------------------------------------------------------- |
| `CkConfigProvider`    | 全局配置提供器，通过 provide/inject 下发表单、表格列与详情项配置；本身也是 `el-config-provider` |
| `CkFormContainer`     | 表单容器，`ElForm` 的轻量封装，支持直接传入 schema 渲染整表单                                   |
| `CkFormItem`          | 表单项，`ElFormItem` 的轻量封装，可脱离容器单独使用                                             |
| `CkFormItemSchema`    | `CkFormItem` 的 Schema 批量渲染实现                                                             |
| `CkPageContainer`     | 页面容器，铺满父级并承担滚动，作为页面根节点                                                    |
| `CkPageContent`       | 页面内容区，提供「标题栏 + 内容区」两段式布局，支持 `show-back` 返回按钮                        |
| `CkPagination`        | 分页器，普通/紧凑两种形态由 `compact` 切换，流式加载由 `stream` 切换                            |
| `CkTableContainer`    | 表格容器，解决表格高度问题，底部 `footer` 插槽用于承载分页                                      |
| `CkTableColumnSchema` | 表格列 Schema 渲染器，把一组列配置批量渲染成 `ElTableColumn`，并提供一层共享默认值              |
| `CkDetailContainer`   | 详情容器，提供标题栏、栅格/纵向布局与 footer 插槽，内部按 schema 批量渲染详情项                 |
| `CkDetailItem`        | 详情项，键值对组件，可脱离容器单独使用；支持字典映射、枚举查找与格式化                          |
| `CkDetailItemSchema`  | `CkDetailItem` 的 Schema 批量渲染实现，可独立使用而不带容器布局                                 |
| `CkTreeContainer`     | 树容器，提供滚动布局与关键词搜索；`ElTree` 由使用者提供，经插槽与 `treeRef` 接入                |

---

## 4. CkConfigProvider：全局配置

`CkConfigProvider` 向整棵组件树注入表单、表格列与详情项的全局配置，子组件无需逐个透传即可统一生效。

```vue
<template>
  <CkConfigProvider
    :form-container="{
      labelWidth: '100px',
      labelPosition: 'right',
      itemMinWidth: '200px',
      itemMaxWidth: '400px',
    }"
    :table-container="{ align: 'center', showOverflowTooltip: true }"
    :detail-container="{
      labelWidth: '96px',
      labelPosition: 'right',
      valueEllipsis: true,
    }"
  >
    <router-view />
  </CkConfigProvider>
</template>
```

它支持三个配置域：

### formContainer

| 配置项          | 说明                                                      |
| --------------- | --------------------------------------------------------- |
| `vertical`      | 是否垂直布局（仅影响 `CkFormContainer` 的直接子元素排列） |
| `labelWidth`    | 标签宽度                                                  |
| `labelPosition` | 标签对齐方式（`left` / `right` / `top`）                  |
| `itemMinWidth`  | 表单项最小宽度                                            |
| `itemMaxWidth`  | 表单项最大宽度                                            |

配置分两层下发：`vertical` 等容器配置通过 `FORM_CONTAINER_PROVIDER` 下发到 `CkFormContainer`；`labelWidth` / `labelPosition` / `itemMinWidth` / `itemMaxWidth` 通过 `FORM_ITEM_PROVIDER` 下发到 `CkFormItem`，链路为 `CkConfigProvider` → `CkFormContainer` → `CkFormItemSchema` → `CkFormItem`。每一层都按同一条链合并取值，越靠近消费方、显式传入的值优先级越高：

```text
组件显式传入 > 注入值 > 组件默认值
```

例如 `CkFormItem` 的标签宽度，取值为 `item.props.labelWidth`（组件值）> `CkConfigProvider` 注入值 > 组件默认值；`item.props` 里没传某项时才会回落到注入值。

### tableContainer

键与 `ElTableColumn` 的属性一一对应，下发给其下所有 `CkTableColumnSchema`。由于组件库不封装 `Table` 与 `TableColumn`，这份配置**只作用于 `ElTableColumn`**。

`prop` / `property` / `label` / `hidden` 是每列各自不同的属性，不参与下发；其余键按 `TABLE_CONTAINER_PROVIDE_KEYS` 逐项与组件值比对。优先级为：

```text
CkTableColumnSchema 的 columnProps > 注入值 > 默认值
```

### detailContainer

下发详情项共用的展示配置，经 `CkDetailContainer` / `CkDetailItemSchema` 转发到其下所有 `CkDetailItem`。可下发的键共 10 个：

```text
labelClass / labelWidth / labelPosition / labelWrap
valueClass / valueEllipsis
dicLoader / dicLabelProp
enumValueProp / enumLabelProp
```

`label` / `value` / `prop` / `hidden` / `visible` 这类每项各自不同的属性不参与下发。覆盖顺序同样是：

```text
item.props（组件值） > CkConfigProvider 注入值 > 组件默认值
```

局部要改就在该项的 `item.props` 里重写。

完整示例见 `example/src/demos/config/ConfigProviderDetail.vue`。

`CkConfigProvider` 本身就是一个 `el-config-provider`，其余属性（`size`、`locale`、`zIndex` 等）会原样透传。

### 国际化

组件库文案由 `CkConfigProvider` 的 `locale` 驱动，与 Element Plus 共用同一个语言源：

```vue
<script setup lang="ts">
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import en from 'element-plus/es/locale/lang/en';
import { ref } from 'vue';

const locale = ref(zhCn);
// 切换：locale.value = en;
</script>

<template>
  <CkConfigProvider :locale="locale">
    <router-view />
  </CkConfigProvider>
</template>
```

切换 `locale` 时，Element Plus 组件与组件库文案（如分页的「加载更多」「没有更多了」）会同步切换，不需要额外配置。

**语言支持范围：目前仅支持 `zh-cn`（中文简体）与 `en`（英文），默认中文。** 未收录的语言一律回退到中文。组件库的全部文案由自己的词典提供（按 `zh-cn` / `en` 两份词典加载），不复用 Element Plus 的词条，避免与 EP 的词典键和插值变量耦合。

需要读取文案时，用 `useCkLocale` 按命名空间取：

```ts
import { useCkLocale } from 'ep-container-kit';

const { t, name } = useCkLocale('pagination');
// t('loadMore')               组件库文案
// t('total', { total: 100 })  带 `{total}` 占位符的文案
// name.value                  'zh-cn' | 'en'
```

需要直接读词典时，可导入 `dictionaries`（语言 → 文案表）与 `resolveName`（把 EP 的 `Language.name` 收窄到组件库支持的语言）两个纯函数。

---

## 5. 表单：Form

### 容器 + Schema

```vue
<script setup lang="ts">
  import { ref } from 'vue';
  import {
    CkFormContainer,
    type FormContainerInstance,
    type FormContainerItem,
  } from 'ep-container-kit';
  import { ElButton } from 'element-plus';

  const formData = ref({ username: '', age: 18 });
  const formRef = ref<FormContainerInstance>();

  const schema: FormContainerItem<typeof formData.value>[] = [
    { prop: 'username', label: '用户名', type: 'input' },
    { prop: 'age', label: '年龄', type: 'inputNumber' },
  ];

  const submit = async () => {
    await formRef.value?.validate();
    // 校验通过，formData 已是最新值
  };
</script>

<template>
  <CkFormContainer ref="formRef" v-model="formData" :schema="schema" vertical>
    <ElButton type="primary" @click="submit">提交</ElButton>
  </CkFormContainer>
</template>
```

完整示例见 `example/src/demos/form/FormContainerBasic.vue`。

### 数据源与校验

`v-model` 是唯一的数据入口。容器把它原样作为内部 `ElForm` 的 `model`，Element Plus 靠这个值定位字段、取到 `el-form-item` 的 `prop` 并执行 `rules`。

- 不需要、也不应该再传 `:model`：该 prop 已从类型中移除，传了会被忽略并在运行时给出 `warn`。
- 写回是**就地修改**：编辑字段时直接改写 `v-model` 传入对象的对应属性，父级持有的同一个对象会实时更新。
- 不派发 `update:modelValue`。需要监听变化请 `watch` 数据对象或用 `computed` 派生。

### 单独使用表单项

```vue
<CkFormItem v-model="formData.username" label="用户名" type="input" />
```

具名插槽（`prefix`、`suffix` 等）会被批量透传，直接写在 `CkFormItem` 上即可生效。

模板中名为 `slot_${prop}` 的插槽优先级最高，可覆盖某个字段的默认控件：

```vue
<CkFormContainer v-model="formData" :schema="schema">
  <template #slot_username>
    <el-input v-model="formData.username" placeholder="自定义控件" />
  </template>
</CkFormContainer>
```

### 实例方法

`CkFormContainer` 通过 `defineExpose` 透出内部 `ElForm` 实例的完整方法（`validate`、`validateField`、`resetFields`、`clearValidate`、`scrollToField` 等），类型为 `FormContainerInstance`（即 `FormInstance`）。

### 默认插槽

`<CkFormContainer>` 的默认插槽优先于 schema：传了默认插槽就完全由调用方接管渲染，`schema` 只在没有默认插槽时生效。

---

## 6. 页面骨架：Page

`CkPageContainer` + `CkPageContent` 是一组页面骨架组件：前者负责铺满父级并承担滚动，后者负责「标题栏 + 内容区」的两段式布局。

```vue
<template>
  <CkPageContainer>
    <!-- 列表页：标题在左，工具栏通过 #header 插槽放在右侧 -->
    <CkPageContent v-if="!current" title="用户列表">
      <template #header>
        <el-input
          v-model="keyword"
          placeholder="按名称搜索"
          style="width: 220px"
        />
      </template>
      <el-table :data="list" @row-click="handleView" />
    </CkPageContent>

    <!-- 详情页：show-back 渲染内置返回箭头，点击后回到列表 -->
    <CkPageContent
      v-else
      :title="`用户详情 - ${current.name}`"
      show-back
      body-class="flex-column row-gap-10"
      @back-click="handleBack"
    >
      <user-detail :user="current" />
    </CkPageContent>
  </CkPageContainer>
</template>
```

完整示例见 `example/src/demos/page/PageContainerBasic.vue` 与 `PageContentBack.vue`。

### CkPageContent 属性

| 属性          | 类型               | 默认值  | 说明                                                       |
| ------------- | ------------------ | ------- | ---------------------------------------------------------- |
| `showBack`    | `boolean`          | `false` | 是否显示返回按钮                                           |
| `title`       | `string`           | `''`    | 标题文案；与 `header` 插槽并存时标题在左、插槽内容在右     |
| `bodyClass`   | `string`           | `''`    | 内容区的额外 class，用于叠加工具类（如 `flex-column`）     |
| `transparent` | `boolean`          | `false` | 组件背景是否透明                                           |
| `fullHeight`  | `boolean`          | `true`  | 组件是否撑满父元素高度；为 `true` 时忽略 `height`          |
| `width`       | `string \| number` | `''`    | 组件宽度，数字按 `px` 处理，也可传 `'100%'`                |
| `height`      | `string \| number` | `''`    | 组件高度，数字按 `px` 处理；仅在 `fullHeight=false` 生效   |

事件：`backClick` —— 点击返回按钮（或聚焦后按回车）时触发。

### 插槽

| 插槽        | 说明                                                             |
| ----------- | ---------------------------------------------------------------- |
| `default`   | 内容区；不传则不渲染内容区 DOM                                   |
| `header`    | 标题栏右侧区域，可单独驱动头部渲染（不传 `title`/`showBack` 时） |
| `back-icon` | 返回按钮图标，默认渲染 Element Plus 的 `ArrowLeft`               |

`back-icon` 存在时**完全接管**图标区域：

```vue
<CkPageContent title="详情" show-back>
  <template #back-icon>
    <ElIcon><Back /></ElIcon>
  </template>
</CkPageContent>
```

### 布局约定

页面容器依赖父级存在**确定高度**，`height: 100%` 才有参照：

```scss
.app-main {
  flex: 1;
  min-height: 0; // flex 子项默认 min-height:auto，不置 0 会撑破容器
  overflow: auto;
}
```

`CkPageContainer` 自身 `overflow: auto`，`CkPageContent` 的内容区 `flex: 1` 且自适应滚动，嵌套使用时无需再手写高度。

---

## 7. 表格：Table

组件库**不封装 `ElTable`**：它的功能面太广，包一层只会变成负担。这里只解决 `ElTable` 自己做不了的两件事——高度布局与列的批量渲染，`ElTable` 依然由使用者显式提供。

```vue
<script setup lang="ts">
  import { ref } from 'vue';
  import { ElTable, ElTag } from 'element-plus';
  import type { PaginationConfig, TableColumnItem } from 'ep-container-kit';
  import {
    CkPagination,
    CkTableColumnSchema,
    CkTableContainer,
    getDefaultPaginationConfig,
  } from 'ep-container-kit';

  type User = {
    name: string;
    address: string;
    status: 'enabled' | 'disabled';
  };

  const rows = ref<User[]>([]);

  // 列配置
  const columns = [
    { prop: 'name', label: '姓名', minWidth: 120 },
    { prop: 'address', label: '地址', minWidth: 220 },
    { prop: 'status', label: '状态', width: 100 },
  ] satisfies TableColumnItem<User>[];

  const pagination = ref<PaginationConfig>(getDefaultPaginationConfig());

  const handleChange = async (config: PaginationConfig) => {
    // 拿到最新的页码与每页条数后重新请求
    const res = await fetchList(config.currentPage, config.pageSize);
    rows.value = res.rows;
    pagination.value.total = res.total;
  };
</script>

<template>
  <!-- 固定高度，表格在内容区内滚动 -->
  <CkTableContainer height="100%">
    <ElTable :data="rows" height="100%">
      <CkTableColumnSchema
        :schema="columns"
        :column-props="{ align: 'center', showOverflowTooltip: true }"
      >
        <template #default="{ row, column }">
          {{ row[column.property as keyof User] }}
        </template>
        <template #slot_status="{ row }">
          <ElTag :type="row.status === 'enabled' ? 'success' : 'info'">
            {{ row.status === 'enabled' ? '启用' : '停用' }}
          </ElTag>
        </template>
      </CkTableColumnSchema>
    </ElTable>

    <template #footer>
      <CkPagination v-model="pagination" @change="handleChange" />
    </template>
  </CkTableContainer>
</template>
```

完整示例见 `example/src/demos/table/TableContainerBasic.vue`。

### CkTableContainer 属性

| 属性          | 类型               | 默认值 | 说明                   |
| ------------- | ------------------ | ------ | ---------------------- |
| `width`       | `string \| number` | `''`   | 宽度，纯数字按 px 处理 |
| `height`      | `string \| number` | `''`   | 高度，纯数字按 px 处理 |
| `bodyClass`   | `string`           | `''`   | 暴露给内容区的 class   |
| `footerClass` | `string`           | `''`   | 暴露给底部区域的 class |

容器是 `display: flex` 的纵向布局：内容区 `flex: 1` 且 `overflow: hidden`，底部区域按内容高度收缩。要让它真正限制表格高度，需要给容器一个确定高度，并让 `ElTable` 也 `height="100%"`——只给容器高度的话，表格仍会按内容撑开。

插槽：

| 插槽      | 说明                                       |
| --------- | ------------------------------------------ |
| `default` | 内容区，放 `ElTable`                       |
| `footer`  | 底部区域，通常放分页器；不传则不渲染该区域 |

### CkTableColumnSchema 属性

| 属性          | 类型                          | 默认值 | 说明                             |
| ------------- | ----------------------------- | ------ | -------------------------------- |
| `schema`      | `TableColumnItem[]`           | `[]`   | 每项渲染成一个 `ElTableColumn`   |
| `columnProps` | `TableContainerProvideConfig` | `{}`   | 所有列共享的属性，等同于批量传参 |

合并优先级：

```text
schema 项 > columnProps > CkConfigProvider 注入 > ElTableColumn 自身默认值
```

`schema` 项的 `hidden` 只控制该列是否渲染，不会作为属性传给 `ElTableColumn`。

### schema 项

每一项就是一份 `ElTableColumn` 的属性表，另有三个自有字段：

| 字段     | 类型               | 说明                                                                     |
| -------- | ------------------ | ------------------------------------------------------------------------ |
| `prop`   | `string`           | 取数字段名，同时决定 `slot_${prop}` 插槽是否生效                         |
| `hidden` | `boolean`          | 为真时该列不渲染，等价于 `v-if`；不会落到 `ElTableColumn` 上             |
| `slots`  | `TableColumnSlots` | 列级插槽，目前只有 `default` 参与优先级比较，其余（`header` 等）原样透传 |

其余字段（`label`、`width`、`align`、`fixed`、`sortable` 等）全部来自 `ElTableColumn` 自身的 props。

### 插槽优先级

列的默认插槽可来自三个地方，下层永远覆盖上层，**不是叠加**：

| 优先级  | 来源                 | 说明                                   |
| ------- | -------------------- | -------------------------------------- |
| 1（低） | `item.slots.default` | 写在 schema 里的列级插槽               |
| 2       | 模板 `#default`      | 组件上声明的默认插槽，作用于所有列     |
| 3（高） | 模板 `#slot_${prop}` | 定向插槽，仅在 `prop` 为 truthy 时生效 |

`header` / `expand` / `filter-icon` 等具名插槽没有定向机制，写在组件上会**同时**给到每一列。

---

## 8. 详情：Detail

详情模块渲染一组键值对。三层各管一件事：`CkDetailContainer` 管标题栏与布局，`CkDetailItemSchema` 管批量渲染，`CkDetailItem` 是真正显示一项的键值对组件——它可以脱离容器与 schema 单独使用。

```vue
<script setup lang="ts">
  import { ref } from 'vue';
  import { CkDetailContainer, type DetailItemItem } from 'ep-container-kit';

  type Profile = { name: string; age: number; role: string; email: string };
  const profile = ref<Profile>({
    name: 'Tom',
    age: 28,
    role: '前端工程师',
    email: 'tom@example.com',
  });

  // prop 指向数据源的同名属性；每项自己的 DetailItem 配置写在 props 里
  const schema: DetailItemItem<Profile>[] = [
    { prop: 'name', label: '姓名' },
    { prop: 'age', label: '年龄' },
    { prop: 'role', label: '岗位', props: { valueClass: 'role-value' } },
    { prop: 'email', label: '邮箱', props: { valueEllipsis: true } },
  ];
</script>

<template>
  <CkDetailContainer
    title="基本信息"
    :source="profile"
    :schema="schema"
    :limit="2"
    :column-gap="24"
  />
</template>
```

完整示例见 `example/src/demos/detail/DetailContainerBasic.vue`。

### CkDetailContainer 属性

| 属性                                          | 类型               | 默认值   | 说明                                             |
| --------------------------------------------- | ------------------ | -------- | ------------------------------------------------ |
| `title`                                       | `string`           | —        | 标题栏文案，也可用 `header` 插槽完全接管         |
| `width`/`height`/`maxHeight`                  | `string \| number` | `''`     | 容器尺寸，纯数字按 px 处理                       |
| `vertical`                                    | `boolean`          | `false`  | 改为纵向排列（默认按 `limit` 分列）              |
| `limit`                                       | `number`           | `0`      | 每行元素数量，决定子元素默认宽度；`0` 表示不限制 |
| `rowGap`/`columnGap`                          | `string \| number` | `'10px'` | 行/列间距，等同 CSS `gap`                        |
| `contentFull`                                 | `boolean`          | `false`  | 为 `true` 时去掉内容区默认的 `10px` padding      |
| `titleClass` / `contentClass` / `footerClass` | `string`           | `''`     | 分别附加给标题栏、内容区、底部区域的 class       |
| `source`                                      | `AnyRecord`        | `{}`     | 数据源对象，供 `schema` 项按 `prop` 取值         |
| `schema`                                      | `DetailItemItem[]` | `[]`     | 详情项配置，逐项渲染成 `CkDetailItem`            |

容器还提供 `header`（scope 含 `title`）、`default`、`footer` 三个插槽；`titleClass` / `contentClass` / `footerClass` 可给各区域附加 class。

### schema 项与优先级

`DetailItemItem<T>` 只有 6 个自有字段，其余 `DetailItemProps` 配置**必须写在 `item.props` 里**（顶层写不生效）：

| 字段     | 类型                                              | 说明                                                               |
| -------- | ------------------------------------------------- | ------------------------------------------------------------------ |
| `prop`   | `string`                                          | 从 `source` 取值的字段名；同时决定 `slot_${prop}` 定向插槽是否生效 |
| `label`  | `string`                                          | 标题，是唯一可在顶层简写的 `DetailItemProps` 字段                  |
| `hidden` | `boolean`                                         | 为真时该项不渲染，优先级最高；不会传给 `CkDetailItem`              |
| `props`  | `DetailItemProps`                                 | 该项专用的 `DetailItem` 属性（字典、枚举、formatter、样式等）      |
| `slots`  | `DetailItemSlots`                                 | 项级插槽，目前 `default` 参与优先级比较                            |
| `render` | `(data, props, provideProps) => Arrayable<VNode>` | 自定义渲染整项，优先级仅次于 `hidden`                              |

合并优先级：

```text
item.props > CkConfigProvider 的 detailContainer 注入 > 组件默认值
```

`value` 的取值顺序是 `item.props.value` → `source[item.prop]` → 组件内部值。

### 显隐控制

`hidden` 与 `props.visible` 都能让一项不显示，但语义不同：

| 配置                        | 位置                                      | 行为                                                          |
| --------------------------- | ----------------------------------------- | ------------------------------------------------------------- |
| `hidden: true`              | `DetailItemItem` 自有字段                 | 等价于 `v-if`，整项不渲染，优先级最高（连 `render` 都会跳过） |
| `props: { visible: false }` | `DetailItemProps`，需写在 `item.props` 里 | 等价于 `v-show`，节点保留在 DOM 中，仅设置 `display: none`    |

`visible` 缺省为 `true`。它和 `hidden` 都是逐项控制，不属于共用展示配置，因此不参与 `CkConfigProvider` 的 `detailContainer` 下发。若外部已用 `style="display: none"` 隐藏某个 `CkDetailItem`，`v-show` 的内联 `display` 可能覆盖它——这种情况请直接使用 `visible`。

### 字典映射与枚举查找

`CkDetailItem` 可把原始值转换为展示值，两者都命中时**字典优先于枚举**：

```vue
<script setup lang="ts">
  import { CkDetailItem, ENUM_RAW_ITEM } from 'ep-container-kit';

  const statusEnum = {
    enabled: { label: '启用', value: 'enabled', color: 'green' },
    disabled: { label: '停用', value: 'disabled', color: 'gray' },
  };
  // 字典由调用方提供查询函数
  const dict = { '1': { label: '启用', value: '1' } };
  const dicLoader = (dicCode: string, value: unknown) =>
    dict[value as string] ?? { label: String(value), value };
</script>

<template>
  <CkDetailItem
    label="状态"
    value="1"
    dic-code="sample_status"
    :dic-loader="dicLoader"
  />

  <CkDetailItem label="状态" value="enabled" :enum-source="statusEnum" />

  <!-- ENUM_RAW_ITEM：拿到整个枚举项，配合插槽自己渲染 -->
  <CkDetailItem
    label="状态"
    value="enabled"
    :enum-source="statusEnum"
    :enum-label-prop="ENUM_RAW_ITEM"
  >
    <template #default="{ next }">
      <span :style="{ color: next.color }">{{ next.label }}</span>
    </template>
  </CkDetailItem>
</template>
```

`enumValueProp`（默认 `value`）指定用哪个字段匹配，`enumLabelProp`（默认 `label`）指定显示哪个字段。`ENUM_RAW_ITEM` 是导出的 `unique symbol` 哨兵值，表示直接返回整个枚举项对象——此时必须用 `default` 插槽自行渲染，否则插值会把对象序列化成 JSON 文本。

### formatter 与插槽

`formatter(prev, next, props)` 在字典/枚举查找**之后**调用：

- `prev` 是原始 `value`
- `next` 是查找到的 `dicItem` / `enumItem`（未命中时就是原始值）
- `props` 是去掉 `formatter` 自身的 `DetailItemProps`
- 返回值**限定为字符串**；需要返回 VNode 时请用 `default` 插槽

```vue
<CkDetailItem label="状态" value="enabled" :enum-source="statusEnum">
  <template #default="{ next, prev }">
    <span class="status" :data-raw="prev">{{ next.label }}</span>
  </template>
</CkDetailItem>
```

插槽作用的两种范围要分清：

| 来源                                           | 作用范围                                   |
| ---------------------------------------------- | ------------------------------------------ |
| `item.slots.default` / 独立使用时的 `#default` | 只替换 value 区域，label 保留              |
| 模板 `#slot_${prop}` / `item.render`           | 接管整个 `CkDetailItem`，连 label 一起替换 |

`slot_${prop}` 只在对应项有 truthy 的 `prop` 时生效，且优先级最高（高于 `item.render`）。容器上的 `#default` 插槽另有含义——它替换的是整个内容区，而非单项的 value。

---

## 9. 分页：Pagination

`CkPagination` 封装 Element Plus 的分页器，把「页码 / 每页条数 / 总条数 / 布局」收敛成一个对象，由 `v-model` 进出。

```vue
<script setup lang="ts">
  import { ref } from 'vue';
  import type { PaginationConfig } from 'ep-container-kit';
  import { CkPagination, getDefaultPaginationConfig } from 'ep-container-kit';

  const list = ref([]);
  // 用工具函数取初始配置，避免各处手写字段
  const pagination = ref<PaginationConfig>(getDefaultPaginationConfig());

  const handleChange = async (config: PaginationConfig) => {
    // 拿到最新的页码与每页条数后重新请求
    const res = await fetchList(config.currentPage, config.pageSize);
    list.value = res.rows;
    pagination.value.total = res.total;
  };
</script>

<template>
  <el-table :data="list" />
  <CkPagination v-model="pagination" @change="handleChange" />
</template>
```

完整示例见 `example/src/demos/pagination/PaginationBasic.vue`。

### 数据契约

`v-model` 的值为 `PaginationConfig`：

| 字段          | 类型                 | 说明                                                         |
| ------------- | -------------------- | ------------------------------------------------------------ |
| `currentPage` | `number`             | 当前页码，从 1 开始                                          |
| `pageSize`    | `number`             | 每页条数                                                     |
| `pageSizes`   | `number[]`           | 每页条数的可选项；**不会自动去重或排序**，请自行保证升序唯一 |
| `total`       | `number`             | 数据总条数                                                   |
| `layout`      | `PaginationLayout[]` | 布局片段，按数组顺序渲染；**不会自动去重**                   |

`getDefaultPaginationConfig(config?)` 返回一份完整配置，默认值为：

```ts
{
  currentPage: 1,
  pageSize: 10,
  total: 0,
  pageSizes: [10, 20, 50, 100, 200, 500],
  layout: ['sizes', 'prev', 'pager', 'next', 'jumper', 'loadMore', 'total'],
}
```

传入的 `Partial<PaginationConfig>` 会覆盖默认值。

### 属性

| 属性         | 类型      | 默认值  | 说明                                                          |
| ------------ | --------- | ------- | ------------------------------------------------------------- |
| `compact`    | `boolean` | `false` | 是否启用紧凑形态；只切换渲染单元，入参不变                    |
| `stream`     | `boolean` | `false` | 是否为流式加载；开启后翻页与计数由 `loadMore` 片段承载        |
| `loaded`     | `number`  | `0`     | 已加载条数，配合 `total` 判断是否还有更多                     |
| `loading`    | `boolean` | `false` | 加载中状态，所有可操作单元不可点击                            |
| `background` | `boolean` | `true`  | 页码按钮是否带背景色                                          |
| `pagerCount` | `number`  | `5`     | 页码按钮数量，超过则折叠为省略号，取值 5–21（偶数向上取奇数） |
| `disabled`   | `boolean` | `false` | 是否禁用                                                      |

其余未声明的 `ElPaginationProps`（如 `popperClass`）会原样透传。被本组件整合或移除的属性见 `InvalidPropKey`，其中 `currentPage` / `pageSize` / `pageSizes` / `total` / `layout` 已收进 `v-model`，不要再作为 prop 传。

事件：

- `change`：参数为最新 `PaginationConfig`
- `loadMore`：点击「加载更多」时触发；仅在 `stream=true`、`loaded < total`、未 `loading`、未 `disabled` 时可能触发

### 布局片段

`PaginationLayout` 的取值：

```text
total | sizes | prev | pager | next | jumper | -> | loadMore
```

`handleLayout(layout, { compact, stream })` 会按当前形态剔除无效片段：

| 条件           | 被剔除的片段                               |
| -------------- | ------------------------------------------ |
| `compact=true` | `->`                                       |
| `stream=true`  | `pager`、`prev`、`next`、`jumper`、`total` |
| `stream=false` | `loadMore`                                 |

规则取并集。`loadMore` 是本组件独有的片段：非紧凑形态交给 Element Plus 时会被翻译成官方的 `slot` 片段；紧凑形态由组件自绘。

### 两套基本单元

`compact` 只决定由哪一套基本单元渲染，入参完全相同：

| 片段       | 非紧凑（Element Plus 单元）      | 紧凑（自研单元）             |
| ---------- | -------------------------------- | ---------------------------- |
| `total`    | `Total 100`（中文「共 100 条」） | 同左，两种形态文案一致       |
| `sizes`    | 每页条数下拉框                   | `− 10 条/页 +` 步进器        |
| `prev`     | 上一页图标按钮                   | 同左                         |
| `pager`    | 页码 + 折叠省略号                | 只显示当前页码，尺寸更小     |
| `next`     | 下一页图标按钮                   | 同左                         |
| `jumper`   | 前往 N 页                        | 同左，输入框更窄             |
| `loadMore` | 加载更多 + 已加载 / 总数量       | 同左                         |
| `->`       | 撑开两侧                         | 紧凑形态下不可用             |

步进器按 `pageSizes` 的**数值顺序**移动（与展示顺序无关），当前值不在候选列表里也能正常增减。

流式加载示例见 `example/src/demos/pagination/PaginationStream.vue` 与 `PaginationStreamCompact.vue`。

### 行为约定

- **就地写回，不派发 `update:modelValue`**：直接改 `v-model` 传入对象的 `currentPage` / `pageSize`。需要监听请用 `@change` 或 `watch` 该对象。
- **条数变更回到第一页**：`pageSize` 改变后统一重置 `currentPage = 1`，下拉选择与步进器共用这条路径。
- **`change` 在 `nextTick` 中派发**，确保回调里读到的配置已是最新值。
- **`loadMore` 只表达意图**：组件不取数，是否还有更多由 `loaded < total` 决定。
- **非紧凑形态直接透传属性**：紧凑形态是自研单元，只接管 `class` 与 `style`。

---

## 10. 树：Tree

`CkTreeContainer` 和表格模块一样**不封装 `ElTree`**。容器只解决 `ElTree` 自己做不了的两件事：撑满父级的滚动布局，以及关键词搜索框。

```vue
<script setup lang="ts">
  import { ref } from 'vue';
  import { ElTree } from 'element-plus';
  import { CkTreeContainer } from 'ep-container-kit';

  const treeRef = ref<InstanceType<typeof ElTree>>();

  const data = [
    {
      id: 1,
      name: '华东',
      children: [
        { id: 11, name: '上海' },
        { id: 12, name: '杭州' },
      ],
    },
    { id: 2, name: '华南' },
  ];
</script>

<template>
  <CkTreeContainer :tree-ref="treeRef">
    <template #default="{ filter }">
      <ElTree
        ref="treeRef"
        :data="data"
        node-key="id"
        :props="{ label: 'name' }"
        :filter-node-method="filter"
      />
    </template>
  </CkTreeContainer>
</template>
```

完整示例见 `example/src/demos/tree/TreeContainerBasic.vue`。

### 容器与树的分工

- **规则由容器给**：默认插槽暴露的 `filter` 是包装后的过滤方法——传了 `filterMethod` 用外部的，没传则用内部默认实现。把它绑到 `ElTree` 的 `filter-node-method`。
- **实例由外部给**：外部本来就要为 `ElTree` 写 `ref`，把这个 ref 顺手传给 `treeRef`，容器才有实例可调 `filter()`。
- **触发时机可配置**：`filterAuto=true`（默认）时，搜索框每次输入（以及点击清空）容器自动调用 `treeRef.filter(value)`；为 `false` 时容器不介入。

### 属性

| 属性           | 类型                          | 默认值 | 说明                                                   |
| -------------- | ----------------------------- | ------ | ------------------------------------------------------ |
| `treeRef`      | `InstanceType<typeof ElTree>` | —      | 外部 `ElTree` 实例，容器用它调用 `filter()`            |
| `filterMethod` | `TreeContainerFilter`         | —      | 自定义节点过滤方法；不传则使用内部默认实现             |
| `filterAuto`   | `boolean`                     | `true` | 搜索框变化时是否由容器自动调用 `treeRef.filter(value)` |

未声明的属性（`class`、`style` 等）透传到容器根元素。

默认插槽参数：

| 参数     | 类型                  | 说明                                                    |
| -------- | --------------------- | ------------------------------------------------------- |
| `filter` | `TreeContainerFilter` | 包装后的过滤方法，绑到 `ElTree` 的 `filter-node-method` |

### 过滤方法

`TreeContainerFilter` 的签名对齐 Element Plus 的 `FilterNodeMethodFunction`：

```ts
type TreeContainerFilter = (
  value: string,
  data: TreeNodeData,
  node: TreeFilterNode,
) => boolean;
```

第三个参数 `node` 是 EP 的节点实例，其 `label` 是 EP 按树的 `props.label` 配置解析后的显示文本（支持字符串字段名与函数两种写法）。内部默认实现正是拿它匹配关键词——**页面上显示什么，搜索就匹配什么**，不依赖数据里字段名一定叫 `name` 或 `label`。

需要自定义规则时传 `filterMethod`：

```ts
const filterMethod: TreeContainerFilter = (value, data, node) => {
  if (!value) return true;
  return (
    String(node.label).includes(value) ||
    String(data.code ?? '').includes(value)
  );
};
```

`filterMethod` 少于三个参数也兼容（TS 允许参数更少的函数赋给签名更多的类型）。

### 行为约定

- **清空即恢复全部**：搜索框带 `clearable`，点击 × 会触发 `input("")`，经 `treeRef.filter("")` 走到默认实现的 `if (!value) return true`。
- **`filterAuto=false` 不接管过滤**：容器只提供搜索框与 `filter` 方法。适合自己做防抖、远程搜索或在别处触发过滤的场景。
- **不参与全局配置**：树容器没有 provide 契约，不受 `CkConfigProvider` 下发影响。
- **布局**：容器是 `display: flex` 纵向布局，`height: 100%`；内容区 `flex: 1` 且 `overflow: auto`，树在内容区内滚动。父级需有确定高度。

---

## 11. 工具函数与类型

组件库内部的公共工具同样对外导出，全部为无副作用纯函数。

### 运行时工具

```ts
import {
  withInstall,
  toSizeValue,
  isObject,
  isArray,
  isNull,
  isUndefined,
  pickEntryProps,
  omitEntryProps,
  filterNullishProps,
  defineProp,
  hasProp,
  jsonParse,
  getPropsDefaultValue,
  getRefExpose,
  handleProvideValue,
  handleInjectValue,
  isSizeValue,
  isNumber,
  isString,
  isBoolean,
  isBigInt,
  isFunction,
  isInstanceOf,
  getDefaultPaginationConfig,
  handleLayout,
  toElPaginationLayout,
  handleJumperPage,
} from 'ep-container-kit';
```

### 常量与 InjectionKey

```ts
import {
  CONTAINER_PREFIX, // 'Ck'
  buildComponentName,
  FORM_CONTAINER_PROVIDER,
  FORM_CONTAINER_PROVIDE_KEYS,
  FORM_ITEM_PROVIDER,
  FORM_ITEM_PROVIDER_KEYS,
  TABLE_CONTAINER_PROVIDER,
  TABLE_CONTAINER_PROVIDE_KEYS,
  DETAIL_CONTAINER_PROVIDER,
  DETAIL_CONTAINER_PROVIDE_KEY,
  ENUM_RAW_ITEM, // 详情项：直接返回整个枚举项对象的哨兵值
  CHANGE_EVENT,
  UPDATE_MODEL_EVENT,
  INPUT_EVENT,
  CONFIRM_EVENT,
  SUCCESS_EVENT,
} from 'ep-container-kit';
```

### 类型

```ts
import type {
  FormContainerItem, // 20 个成员的判别联合
  FormContainerProps,
  FormContainerInstance,
  FormContainerEmits,
  FormContainerEmitsTuple, // 事件名 → 参数元组
  FormItemBase,
  FormItemProps,
  FormItemSchemaProps,
  ConfigProviderProps,
  ConfigProviderProvide,
  FormContainerProvideConfig,
  FormItemProvideConfig,
  TableColumnItem,
  TableContainerProvideConfig,
  DetailItemItem, // 详情项配置：prop 受业务数据类型约束
  DetailItemProps,
  DetailContainerProvideConfig,
  DetailItemSlots,
  PaginationConfig,
  PaginationLayout,
  TreeContainerFilter,
  CkLocaleName, // 组件库支持的语言：'zh-cn' | 'en'
  CkLocaleMessages, // 按命名空间分组的文案契约
  CkNamespace, // 文案命名空间，取自 CkLocaleMessages 的键
  BaseDefaultPropsSource, // 默认值源：对象/数组成员必须是工厂函数
  BaseDefaultPropsHolder, // 占位源：只能写 undefined，交给 withDefaults
  PropsDefaultValue, // getPropsDefaultValue 的返回值：真实默认值 + 布尔占位
  AnyRecord,
  AnyValue,
  Arrayable,
  ValueOfRecord,
  EmitsToTuples, // 函数签名 → 参数元组
  TuplesToEmits, // 参数元组 → 函数签名
} from 'ep-container-kit';
```

Schema 类型支持泛型，`prop` 会被约束为业务数据类型的键：

```ts
type UserForm = { username: string; role: string };

const schema: FormContainerItem<UserForm>[] = [
  { prop: 'username', label: '用户名', type: 'input' },
  // { prop: 'name', ... } // 编译期报错：'name' 不在 UserForm 中
];
```

### 事件类型：元组 ↔ 函数签名

Vue 的 `defineEmits` 支持两种声明形态：**参数元组**（`{ submit: [] }`）与**函数签名**（`{ submit(): void }`）。本库统一用元组声明事件，两个方向各有一个工具类型互转：

```ts
import type { EmitsToTuples, TuplesToEmits } from 'ep-container-kit';

type Emits = {
  submit: () => void;
  validate: (prop: string, ok: boolean) => void;
};
type EmitsTuple = EmitsToTuples<Emits>;
// { submit: []; validate: [prop: string, ok: boolean] }

type Listeners = TuplesToEmits<EmitsTuple>;
// { submit: () => void; validate: (prop: string, ok: boolean) => void }
```

两者都是同态映射，成员的 `?` 可选性与 JSDoc 注释会被原样保留；只需关注「元组 ↔ 函数」这一层转换，不必维护两份事件声明。

---

## 12. 使用 FAQ

### 样式没生效怎么办？

确认已引入 `ep-container-kit/dist/index.css`，同时确认 Element Plus 自身样式也已引入。`col` 占列依赖 `index.css` 里的 `column-N` 工具类。

### 为什么 `CkFormContainer` 不接 `:model`？

`v-model` 是唯一数据入口，容器会在内部把它绑到 `el-form`。`:model` 已从类型中移除，传了会被忽略并告警；写回是就地修改同一个对象引用，不派发 `update:modelValue`。

### 为什么 `CkTableColumnSchema` 要多包一层 `columnProps`？

两个原因：

1. `@vue/compiler-sfc` 无法把 `ComponentProps<typeof ElTableColumn>` 这类泛型 SFC 的条件类型展开成运行时 props 声明。
2. 即使能展开，平铺后所有 Boolean 属性都会在缺席时被 Vue 补成 `false`，反过来盖掉 `ElTableColumn` 自己的默认值（如 `resizable`、`filterMultiple` 本该是 `true`）。

收进 `columnProps` 后，props 声明保持简单，Boolean 默认值完全交给 `ElTableColumn` 自己处理。

### 为什么 `class` 和事件落在内层 `el-form-item` 上？

`CkFormItem` / `CkFormItemSchema` 的根节点是动态 component，没有天然的透传目标，因此关闭自动继承，把 `class`、事件、原生属性手动合并到内部 `el-form-item`，行为与直接写 Element Plus 一致。

### `CkFormContainer` 的默认插槽会覆盖 schema 吗？

会。默认插槽优先于 schema：传了默认插槽就完全由调用方接管渲染。

### 和 Element Plus 版本升级冲突吗？

本库只使用 Element Plus 公开的组件与类型导出，不侵入内部实现。小版本升级通常无需改动；大版本请留意其 Breaking Changes。注意 `CkPagination` 的非紧凑流式加载依赖 Element Plus 未写进文档的 `slot` 布局片段，升级后建议回归这条路径。

---

# 第二部分 · 开发指南

## 1. 仓库结构

本仓库是 pnpm workspace monorepo，内部包全部 `private`，**只有 `packages/ep-container-kit` 会被发布**。

```text
ep-container-kit/
├── packages/
│   ├── components/            # @ep-container-kit/components（组件实现）
│   │   ├── config-provider/
│   │   ├── detail-container/  # CkDetailContainer + CkDetailItem + CkDetailItemSchema
│   │   ├── form-container/
│   │   ├── page-container/    # CkPageContainer + CkPageContent
│   │   ├── pagination/        # CkPagination
│   │   ├── table-container/   # CkTableContainer + CkTableColumnSchema
│   │   ├── tree-container/    # CkTreeContainer
│   │   └── index.ts
│   ├── constants/             # @ep-container-kit/constants（事件名、组件名前缀）
│   ├── locale/                # @ep-container-kit/locale（组件库文案词典与 useCkLocale）
│   │   └── src/lang/          # zh-cn / en 两份词典
│   ├── types/                 # @ep-container-kit/types（公共类型）
│   ├── utils/                 # @ep-container-kit/utils（运行时工具）
│   ├── styles/                # @ep-container-kit/styles（布局工具类、动画）
│   └── ep-container-kit/      # ep-container-kit（唯一发布包，库模式构建）
│       ├── index.ts
│       ├── vite.config.ts
│       └── dist/
├── example/                   # @ep-container-kit/example（演示与调试，不发布）
│   └── src/
│       ├── App.vue            # 后台管理式布局：左侧菜单 + 右侧内容
│       ├── router/            # menu.ts 是菜单树，路由表由它派生
│       ├── demos/             # 每个示例一个 SFC，用 ?raw 同时作为源码展示
│       ├── views/             # 每个组件一页，一页由多个 page-content 组成
│       └── components/        # DemoPage / DemoBlock / CodeBlock
├── tsconfig.json
├── tsconfig.node.json
└── pnpm-workspace.yaml
```

---

## 2. 架构与约定

### 2.1 依赖方向

包依赖是单向 DAG，无循环。箭头右侧依赖左侧：

```text
types   ← constants ─┐
        ← utils ─────┼← components ← ep-container-kit
locale ──────────────┤
styles ──────────────┘
```

`types`、`locale`、`styles` 是叶子包，不依赖其他内部包；`constants` 与 `utils` 都只依赖 `types`；`components` 依赖上述五个包；发布包 `ep-container-kit` 依赖全部。

### 2.2 路径约定

与 Element Plus 一致：

- **包内引用用相对路径**，省略 `.ts` 扩展名（`.vue` 保留）：`import { isObject } from './types'`
- **跨包引用用包名**：`import { withInstall } from '@ep-container-kit/utils'`
- 解析分两层：pnpm workspace 软链（`node_modules/@ep-container-kit/*`）为主，`tsconfig.json` 的 `paths` 仅为 `pnpm install` 之前的编辑器兜底
- 不再需要 `vite.config.ts` 里的 `resolve.alias`——包名即真相，改目录/改名不会断链

### 2.3 provide 契约分层

- **通用机制放 `packages/types/provide.ts`**：`ConfigProvideKey<T>`、`ConfigProviderProvide<T>`，不出现任何具体组件类型。
- **组件专属契约放组件自己的 `src/provide.ts`**：域配置类型（从组件 Props 派生）、`<XXX>_PROVIDER` Symbol、`<XXX>_PROVIDE_KEYS` 三者同文件，并在组件 `index.ts` 里转出。
- `packages/constants` 不再存放任何 provide key。

新增一个组件域的 provide 配置时，落点固定为五处：

1. 组件 `src/provide.ts`
2. 组件 `index.ts`
3. `packages/components/package.json` 的 exports
4. `config-provider` 的 props + provide 调用
5. 消费方 inject

跨组件消费走包名子路径 `@ep-container-kit/components/<comp>`，不穿透 `src`、不用相对路径。需要 `tsconfig.json` 的 `@ep-container-kit/components/*` 包含 `./packages/components/*/index.ts` 候选，并在 `packages/components/package.json` exports 中显式列出该子路径。

### 2.4 组件文件约定

- 组件名统一由 `buildComponentName('Xxx')` 生成，带 `Ck` 前缀。
- 所有组件都设置 `inheritAttrs: false`、`useAttrs()` 并手动绑定 attrs（见 [属性透传](#23-属性透传)）。
- Slots 类型一律用 `type` 别名定义，不用 `interface`。原因见 [关键实现决策](#5-关键实现决策)。
- 默认值分「源」与「占位」两份，见 [默认值与布尔占位](#24-默认值与布尔占位)。
- 公共工具函数（`packages/utils`）不为方便单个组件的调用而放宽签名，改为调用点自行适配。
- 常量为一次性使用而存在时不要抽出来，规则函数直接内联写规则本身。
- `as const` 常量若被 `satisfies` 校验，注意 `ValueOfArray` 的形参是可变的 `Array<T>`，不能加 `readonly`。

---

## 3. 本地开发

```bash
pnpm install

pnpm dev         # 启动 example（http://localhost:5173）
pnpm type-check  # vue-tsc + tsc 双项目类型检查
pnpm lint        # oxlint + eslint --fix
pnpm format      # prettier
pnpm test:unit   # vitest（example/src/**/__tests__）
pnpm build       # 构建组件库到 packages/ep-container-kit/dist
```

`example/vite.config.ts` 把 `ep-container-kit` 别名指向源码，改组件源码无需先 build 即可热更新。

### 测试约定

- 单元测试放在 `example/src/__tests__/`（vitest `include` 限定该模式）。
- 通过包入口 `ep-container-kit` 引用被测代码，不穿透内部 `src`。
- `vi.fn()` 必须带类型参数（`vitest/require-mock-type-parameters`）。

> **测试环境注意**：`example/vitest.config.ts` 对 `element-plus` 与 `async-validator` 配置了 `server.deps.inline`。二者默认会被 vitest 外部化交给 Node 加载，而 element-plus 内部 `import AsyncValidator from 'async-validator'` 会拿到 CJS 的 `{ default: fn }` 对象而非构造函数，`new AsyncValidator()` 抛错后被吞掉，表现为 `form.validate()` 永远 resolve 成 `true`、校验失败用例静默通过。新增测试依赖时若遇到类似「断言不生效」，优先检查这里。

---

## 4. 构建与发布

```text
packages/ep-container-kit/dist/
├── index.mjs   # ESM
├── index.cjs   # CJS
├── index.d.ts  # 单文件类型声明（已内联全部内部类型，无 @ep-container-kit/* 泄漏）
└── index.css   # 组件样式 + 工具类
```

```bash
pnpm build
cd packages/ep-container-kit
npm publish        # publishConfig.access = public
```

`prepublishOnly` 已挂 `pnpm build`，即使跳过手动 build，发布前也会自动构建一次。

`files` 仅包含 `dist`、`README.md`、`LICENSE`。`vue`、`element-plus`、`@element-plus/icons-vue` 为 peerDependencies，不会被打入产物。

---

## 5. 关键实现决策

### 为什么不封装 `ElTable` / `ElTree`？

它们的功能面太广，包一层只会变成负担。组件库只补 Element Plus 自己做不到的部分：

- 表格：高度布局 + 列的批量渲染
- 树：滚动布局 + 关键词搜索

`ElTable` / `ElTree` 仍由使用者显式提供，通过插槽与 ref 接入。

### 为什么 Slots 类型用 `type` 而不用 `interface`？

`h()` children 的精确重载要求 `RawSlots = { [name: string]: unknown; $stable?: boolean }`，即带字符串索引签名。TS 中只有 `type` 别名会隐式获得字符串索引签名，`interface` 不会。

用 `interface` 会导致 `h(Comp, props, slots)` 的所有精确重载失败，退回兜底重载后报出「props 缺少 `$` / `$data` / `$props`」这类错位错误——报错参数未必是真凶，排查时要按参数逐个删减做受控实验。

### 为什么 `CkFormItem` / `CkFormItemSchema` 用运行时 props 声明？

`FormItemProps` 是 20 个成员的判别联合，`defineProps<T>()` 要求 `@vue/compiler-sfc` 在构建期把它翻译成运行时 props，解析该联合会无限递归（`RangeError: Maximum call stack size exceeded`）。因此显式声明运行时 props，再断言回类型，对外暴露的 Schema 类型不受影响。

### 为什么 `columnProps` 要单独包一层？

见 [使用 FAQ](#为什么-cktablecolumnschema-要多包一层-columnprops)。核心是编译器无法展开泛型 SFC 的条件类型，以及 Boolean 属性缺省会被 Vue 补 `false` 覆盖组件自身默认值。

### 为什么不提供全局样式重置？

见 [样式边界](#25-样式边界)。核心是避免 `*` 选择器静默改变宿主布局、命中第三方组件。

### 为什么 `ENUM_RAW_ITEM` 用 `Symbol` 而不是字符串？

`enumLabelProp` 要区分「取枚举项某个属性」与「直接返回整个枚举项对象」两种语义。用字符串可能与枚举项自身的拓展属性名冲突，因此用 `unique symbol` 哨兵值。未传或传 `undefined` / `null` 时走注入值或默认值 `label`。

### 为什么手动绑定 attrs？

见 [属性透传](#23-属性透传)。核心是动态根节点没有天然透传目标，以及避免 `$attrs` 覆盖内部 `v-model` 绑定。

### 为什么默认值要分「源」与「占位」？

见 [默认值与布尔占位](#24-默认值与布尔占位)。核心是对象/数组默认值必须每实例独立求值，以及布尔 prop 的「没传」与「显式 false」必须可区分。

---

## 6. 开发 FAQ

### 改完代码要跑什么？

```bash
pnpm type-check
pnpm lint
pnpm test:unit
pnpm build
```

至少要保证 `npx vue-tsc --noEmit -p tsconfig.json` 中 `packages/components/**` 为 0 错误。

### 新增组件要改哪些地方？

1. `packages/components/<comp>/src/` 下实现组件与 `index.ts`
2. `packages/components/index.ts` 导出
3. `packages/components/package.json` 的 exports 添加子路径
4. `packages/ep-container-kit/index.ts` 通过 `export *` 自动带出
5. `example/src/router/menu.ts` 添加菜单与示例页

如果引入新的 provide 域，再按 [provide 契约分层](#23-provide-契约分层) 的五处落点补齐。

### 发现报错文本指向的参数看起来不是真凶怎么办？

先按参数逐个删减做受控实验，定位到真正不匹配的重载参数。`h()` 的 slots 报错就是典型例子，见 [为什么 Slots 类型用 type](#为什么-slots-类型用-type-而不用-interface)。

---

# 路线图

| 模块       | 组件                                                                    | 状态      |
| ---------- | ----------------------------------------------------------------------- | --------- |
| Form       | `CkConfigProvider`、`CkFormContainer`、`CkFormItem`、`CkFormItemSchema` | ✅ 已实现 |
| Page       | `CkPageContainer`、`CkPageContent`                                      | ✅ 已实现 |
| Table      | `CkTableContainer`、`CkTableColumnSchema`                               | ✅ 已实现 |
| Pagination | `CkPagination`                                                          | ✅ 已实现 |
| Detail     | `CkDetailContainer`、`CkDetailItem`、`CkDetailItemSchema`               | ✅ 已实现 |
| Tree       | `CkTreeContainer`                                                       | ✅ 已实现 |
| TreeSelect | `CkTreeSelect`                                                          | 🚧 规划中 |

样式模块拆分（`tree.css`）随剩余组件一并落地。

---

## 贡献

提交 PR 前请确认：`pnpm type-check`、`pnpm lint`、`pnpm test:unit`、`pnpm build` 全部通过。

提交时按类型写 message（`feat:` / `fix:` / `docs:` / `refactor:` / `test:` 等），并明确排除不应提交的新增文件。

---

## 许可证

[MIT](./LICENSE)

---

## 声明

本项目是基于 Element Plus 生态的第三方容器组件封装，与 Element Plus 官方团队**无任何隶属或合作关系**。项目名称中的 `ep` 为社区通用缩写，不构成对任何商标的使用主张。

Element Plus 版权归其作者及贡献者所有，遵循 [MIT License](https://github.com/element-plus/element-plus/blob/dev/LICENSE)。
