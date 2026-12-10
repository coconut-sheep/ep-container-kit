# ep-container-kit

基于 [Element Plus](https://element-plus.org/) 的 **Schema 驱动**容器组件库。

用一份数据描述整张表单，容器负责布局、取值、校验与全局配置下发。

> **当前状态**：`v0.1.0`，表单域（Form）、页面骨架（Page）、分页（Pagination）、表格（Table）、详情（Detail）、树容器（Tree）六个模块已实现并具备完整发布链路。

---

## 简介

`ep-container-kit` 不是又一个 Element Plus 封装集合，而是**在 ElForm 之上补一层「数据描述界面」的能力**：

- 一份 `schema` 数组即可渲染整张表单，字段的 `prop` 与数据源自动双向绑定
- 布局（垂直/水平、`col` 占列、表单项宽度）由容器统一接管
- 标签宽度、对齐方式等规范通过 `CkConfigProvider` 一次下发，全局生效
- 原生属性不塞进 schema，统一走 `props` / `slots` / `events` 透传，schema 不会无限膨胀

---

## 特性

- **Schema 驱动**：`type` + `prop` + `props` 描述表单项，支持 17 种内置控件与 `custom` / `render` 两种逃生通道
- **三级配置优先级**：`组件显式传入 > CkConfigProvider 注入 > 组件默认值`
- **属性透传明确**：`CkFormItem` / `CkFormItemSchema` 关闭属性自动继承并手动透传到 `el-form-item`；`CkFormContainer` 同样关闭自动继承，按 `$attrs` → `el-form` 声明过的 props → `v-model` 的顺序显式绑定，保证误传的 `:model` 盖不掉数据源
- **类型完整**：`FormContainerItem<T>` 是 20 个成员的判别联合，`prop` 受业务数据类型约束
- **页面骨架**：`CkPageContainer` + `CkPageContent` 提供「滚动容器 + 标题栏 + 内容区」的标准页面布局，`show-back` 内置返回箭头
- **表格只补缺口**：`CkTableContainer` 负责高度布局与 `footer` 插槽，`CkTableColumnSchema` 负责列的批量渲染并支持一层共享默认值；`ElTable` 不封装，仍由使用者显式提供
- **详情键值对**：`CkDetailContainer` 负责标题与栅格布局，`CkDetailItemSchema` 负责键值对的批量渲染并支持字典映射、枚举查找；`CkDetailItem` 可脱离容器单独使用
- **树搜索**：`CkTreeContainer` 只负责树的滚动布局与关键词搜索，`ElTree` 仍由使用者提供；搜索规则经插槽下发、触发时机可自动也可交给外部，两者解耦
- **样式无侵入**：页面容器只用纯色底 + 细边框，颜色全部可被 Element Plus 主题变量覆盖；产物不含任何全局选择器（无 `*` / `html` / `body` 规则），不改宿主的 `box-sizing`、字体与滚动行为
- **标准库产物**：ESM + CJS + 单文件 d.ts + 独立 CSS，`vue` / `element-plus` / `@element-plus/icons-vue` 走 peer

---

## 组件总览

| 组件                  | 说明                                                                                          |
| --------------------- | --------------------------------------------------------------------------------------------- |
| `CkConfigProvider`    | 全局配置提供器，通过 provide/inject 下发表单、表格列与详情项的全局配置；本身也是 `el-config-provider` |
| `CkFormContainer`     | 表单容器，`ElForm` 的轻量封装，支持直接传入 schema 渲染整表单                                 |
| `CkFormItem`          | 表单项，`ElFormItem` 的轻量封装，可脱离容器单独使用                                           |
| `CkFormItemSchema`    | `CkFormItem` 的 Schema 批量渲染实现                                                           |
| `CkPageContainer`     | 页面容器，铺满父级并承担滚动，作为页面根节点                                                  |
| `CkPageContent`       | 页面内容区，提供「标题栏 + 内容区」两段式布局，支持 `show-back` 返回按钮                      |
| `CkPagination`        | 分页器，两套基本单元由 `compact` 切换，数据由 `v-model` 提供                                  |
| `CkTableContainer`    | 表格容器，解决表格高度问题，底部 `footer` 插槽用于承载分页                                    |
| `CkTableColumnSchema` | 表格列 Schema 渲染器，把一组列配置批量渲染成 `ElTableColumn`，并提供一层共享默认值            |
| `CkDetailContainer`   | 详情容器，提供标题栏、栅格/纵向布局与 footer 插槽，内部按 schema 批量渲染详情项               |
| `CkDetailItem`        | 详情项，键值对组件，可脱离容器单独使用；支持字典映射、枚举查找与格式化                        |
| `CkDetailItemSchema`  | `CkDetailItem` 的 Schema 批量渲染实现，可独立使用而不带容器布局                               |
| `CkTreeContainer`     | 树容器，提供滚动布局与关键词搜索；`ElTree` 由使用者提供，经插槽与 `treeRef` 接入               |

---

## 快速开始

### 环境要求

| 依赖                      | 版本                           |
| ------------------------- | ------------------------------ |
| Vue                       | `>= 3.4`                       |
| Element Plus              | `>= 2.7`                       |
| `@element-plus/icons-vue` | `>= 2.3`                       |
| Node.js                   | `>= 22.18`（仅开发本仓库需要） |

`@element-plus/icons-vue` 是 Element Plus 自身的依赖，但 pnpm 不会把它提升到宿主
`node_modules` 顶层，因此需要显式安装——否则加载 `ep-container-kit` 时会抛
`ERR_MODULE_NOT_FOUND`。

### 安装

```bash
pnpm add ep-container-kit @element-plus/icons-vue
# npm install ep-container-kit
# yarn add ep-container-kit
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

### 按单组件注册

注册名取自组件自身的 `name`（统一带 `Ck` 前缀）：

```ts
import { createApp } from 'vue';
import { CkFormContainer } from 'ep-container-kit';

const app = createApp(App);
app.use(CkFormContainer); // 等价于 app.component('CkFormContainer', CkFormContainer)
```

### 样式产物

| 文件             | 内容                                                                            |
| ---------------- | ------------------------------------------------------------------------------- |
| `dist/index.css` | 组件样式 + 布局工具类（`column-*`、`flex-*`、`gap-*`、`margin-*` 等）+ 过渡动画 |

目前所有模块样式仍为单文件，尚未按模块拆分（`tree.css` 等仍在同一份产物中）。

> `col` 属性依赖 `index.css` 中的 `column-N` 工具类，请务必引入样式，否则占列布局不生效。

#### 不做全局重置

`dist/index.css` **不含任何全局选择器**（没有 `*`、`html`、`body` 规则），它只声明组件类名与 `[data-v-xxx]` 属性选择器，作用范围限定在组件自身渲染出的元素上。这与 Element Plus 一致——后者同样不做全局重置，118 处 `box-sizing: border-box` 全部写在组件类上，`*` 选择器 0 处。

这样做的原因：`* { box-sizing: border-box }` 会静默改变宿主既有布局。宿主里写了 `width: 100px; padding: 10px` 期待占 120px 的元素，引入组件库后会变成 100px；而且 `*` 的特异性为 0，一旦宿主也有同名规则，胜负完全取决于样式加载顺序，会变成极难定位的问题。`*` 还会命中第三方组件（地图、富文本编辑器、其他 UI 库）。

组件的盒模型由 `ck-border-box` mixin 统一提供，每个组件只需一行：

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

它编译成三条属性选择器，而不是通配符：

```css
[data-v-a06c0e8a],
[data-v-a06c0e8a]::before,
[data-v-a06c0e8a]::after {
  box-sizing: border-box;
}
```

Vue 的 scoped 编译器会把裸 `*` 替换成 `[data-v-xxx]`，因此它只命中当前组件模板渲染出的元素。宿主通过插槽传入的内容带的是宿主的 scopeId，子组件内部元素带的是子组件自己的 scopeId，两者都不匹配，不会被改写。

**宿主侧仍建议自行声明 `border-box`**，它只影响布局工具类：

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

缺少它时组件自身不受影响（已由 mixin 保证），但 `width-50` 这类百分比工具类叠加 `padding` 后会在 `content-box` 下溢出容器。

> 组件库自身严格遵守这条边界：`box-sizing` 只出现在组件 scoped 样式里；宿主专属的全局样式（`html` / `body` 尺寸与滚动行为、字体栈、`user-select`、`#app` 背景等）一概不提供，统一交由宿主决定。

---

## 核心概念：Schema 驱动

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

设计上遵循两条边界：

1. **Schema 只收录高频变化的配置**，其余原生属性通过 `props` 原样透传给默认插槽中的控件，避免 schema 无限膨胀。
2. **动态显隐用布尔表达**：`hidden` 等价于 `v-if`（彻底移除），`visible` 等价于 `v-show`（仅隐藏样式）；需要更复杂的自定义渲染时用 `itemRender` 接管。

### 内置控件类型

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

`type` 写错时，该成员会坍缩到 `FormItemAny`，其 `type` 字段类型为 `never`，编译期即可发现。

---

## Form 用法

### 容器 + Schema

```vue
<script setup lang="ts">
  import { ref } from 'vue';
  import {
    CkFormContainer,
    type FormContainerInstance,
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

### 数据源与校验

`v-model` 是唯一的数据入口。容器把它原样作为内部 `ElForm` 的 `model`，Element Plus 正是靠这个值定位字段、取到 `el-form-item` 的 `prop` 并执行 `rules`——所以**不需要、也不应该再传 `:model`**：

- `:model` 已从 props 类型中移除，传了会被忽略（运行时给出一条 `warn`），因为数据源已经由 `v-model` 提供，容器会在内部把 `v-model` 的值绑定到 `el-form` 上。
- 写回是**就地修改**：编辑字段时容器直接改写 `v-model` 传入对象的对应属性，父级持有的同一个对象会实时更新；也因此不会派发 `update:modelValue`。需要监听变化请 `watch` 数据对象，或用 `computed` 派生，不要依赖 `@update:model-value`。

### 单独使用表单项

`CkFormItem` 的 `v-model` 直接绑定单个值，无需 schema：

```vue
<CkFormItem v-model="formData.username" label="用户名" type="input" />
```

具名插槽（`prefix`、`suffix` 等）会被批量透传，直接写在 `CkFormItem` 上即可生效。模板中名为 `slot_${prop}` 的插槽优先级最高，可用来覆盖某个字段的默认控件（插槽内自行读写数据源）：

```vue
<CkFormContainer v-model="formData" :schema="schema">
  <template #slot_username>
    <el-input v-model="formData.username" placeholder="自定义控件" />
  </template>
</CkFormContainer>
```

### 实例方法

`CkFormContainer` 通过 `defineExpose` 透出内部 `ElForm` 实例的完整方法（`validate`、`validateField`、`resetFields`、`clearValidate`、`scrollToField` 等），类型为 `FormContainerInstance`（即 `FormInstance`）。

---

## 页面容器

`CkPageContainer` + `CkPageContent` 是一组页面骨架组件：前者负责铺满父级并承担滚动，后者负责「标题栏 + 内容区」的两段式布局。

```vue
<template>
  <CkPageContainer>
    <!-- 列表页：标题在左，工具栏通过 #header 插槽放在右侧 -->
    <CkPageContent v-if="!current" title="资产列表">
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
      :title="`资产详情 - ${current.name}`"
      show-back
      body-class="flex-column row-gap-10"
      @back-click="handleBack"
    >
      <asset-detail :asset="current" />
    </CkPageContent>
  </CkPageContainer>
</template>
```

### CkPageContent 属性

| 属性         | 类型               | 默认值  | 说明                                                       |
| ------------ | ------------------ | ------- | ---------------------------------------------------------- |
| `showBack`   | `boolean`          | `false` | 是否显示返回按钮                                           |
| `title`      | `string`           | `''`    | 标题文案；与 `header` 插槽并存时标题在左、插槽内容在右     |
| `bodyClass`  | `string`           | `''`    | 内容区的额外 class，用于叠加工具类（如 `flex-column`）     |
| `fullHeight` | `boolean`          | `true`  | 内容区是否撑满父元素高度；为 `true` 时忽略 `height`        |
| `width`      | `string \| number` | `''`    | 内容区宽度，数字按 `px` 处理，也可传 `'100%'`              |
| `height`     | `string \| number` | `''`    | 内容区高度，数字按 `px` 处理；仅在 `fullHeight=false` 生效 |

事件：`backClick` —— 点击返回按钮（或聚焦后按回车）时触发。

### 插槽

| 插槽        | 说明                                                             |
| ----------- | ---------------------------------------------------------------- |
| `default`   | 内容区；不传则不渲染内容区 DOM                                   |
| `header`    | 标题栏右侧区域，可单独驱动头部渲染（不传 `title`/`showBack` 时） |
| `back-icon` | 返回按钮图标，默认渲染 Element Plus 的 `ArrowLeft`               |

`back-icon` 存在时**完全接管**图标区域，可用于换成其他图标集或自定义 SVG：

```vue
<CkPageContent title="详情" show-back>
  <template #back-icon>
    <ElIcon><Back /></ElIcon>
  </template>
</CkPageContent>
```

### 布局约定

页面容器依赖于父级存在**确定高度**，`height: 100%` 才有参照：

```scss
.app-main {
  flex: 1;
  min-height: 0; // flex 子项默认 min-height:auto，不置 0 会撑破容器
  overflow: auto;
}
```

`CkPageContainer` 自身 `overflow: auto`，`CkPageContent` 的内容区 `flex: 1` 且自适应滚动，嵌套使用时无需再手写高度。

### 主题变量

这两个组件的底色与描边全部走 Element Plus 主题变量，不读取宿主自定义变量：

| 用途     | 变量                        |
| -------- | --------------------------- |
| 页面底色 | `--el-bg-color-page`        |
| 标题栏底 | `--el-bg-color`             |
| 描边     | `--el-border-color-lighter` |
| 文字     | `--el-text-color-primary`   |
| 返回高亮 | `--el-color-primary`        |

---

## 表格：容器 + Schema

组件库**不封装 `ElTable`**：它本身的功能面太广，包一层只会变成负担。这里的封装只解决 `ElTable` 自己做不了的两件事——高度布局与列的批量渲染，`ElTable` 依然由使用者显式提供。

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

  type Asset = { name: string; ip: string; status: 'online' | 'offline' };

  const rows = ref<Asset[]>([]);

  // 用 satisfies 而不是类型标注：既校验 prop 是 Asset 的键，又不会把 slots 带进推断结果
  const columns = [
    { prop: 'name', label: '名称', minWidth: 160 },
    { prop: 'ip', label: 'IP', minWidth: 140 },
    { prop: 'status', label: '状态', width: 100 },
  ] satisfies TableColumnItem<Asset>[];

  const pagination = ref<PaginationConfig>(
    getDefaultPaginationConfig({ total: 0 }),
  );

  const handleChange = async (config: PaginationConfig) => {
    // 事件在 nextTick 派发，此时 config 已是最新值，直接拿去请求
    const res = await fetchList(config.currentPage, config.pageSize);
    rows.value = res.rows;
    pagination.value.total = res.total;
  };
</script>

<template>
  <!-- 容器给出确定高度，ElTable 也 height="100%"，表格才会在内容区内滚动 -->
  <CkTableContainer height="100%">
    <ElTable :data="rows" height="100%">
      <CkTableColumnSchema
        :schema="columns"
        :column-props="{ align: 'center', showOverflowTooltip: true }"
      >
        <!-- 模板默认插槽作用于所有列，按列自身声明的 prop 取对应字段 -->
        <template #default="{ row, column }">
          {{ row[column.property as keyof Asset] }}
        </template>
        <!-- slot_${prop} 定向插槽只接管 prop 为 status 的那一列，优先级最高 -->
        <template #slot_status="{ row }">
          <ElTag :type="row.status === 'online' ? 'success' : 'info'">
            {{ row.status === 'online' ? '在线' : '离线' }}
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

完整可运行版本见 `example/src/demos/table/TableContainerBasic.vue`。

### CkTableContainer 属性

| 属性          | 类型               | 默认值 | 说明                   |
| ------------- | ------------------ | ------ | ---------------------- |
| `width`       | `string \| number` | `''`   | 宽度，纯数字按 px 处理 |
| `height`      | `string \| number` | `''`   | 高度，纯数字按 px 处理 |
| `bodyClass`   | `string`           | `''`   | 暴露给内容区的 class   |
| `footerClass` | `string`           | `''`   | 暴露给底部区域的 class |

容器是 `display: flex` 的纵向布局：内容区 `flex: 1` 且 `overflow: hidden`，底部区域按内容高度收缩。要让它真正限制表格高度，需要给容器一个确定高度（如 `height="100%"` 且父级有高度），并让 `ElTable` 也 `height="100%"`——只给容器高度的话，表格仍会按内容撑开。

### 插槽

| 插槽      | 说明                                       |
| --------- | ------------------------------------------ |
| `default` | 内容区，放 `ElTable`                       |
| `footer`  | 底部区域，通常放分页器；不传则不渲染该区域 |

### CkTableColumnSchema 属性

| 属性          | 类型                          | 默认值 | 说明                             |
| ------------- | ----------------------------- | ------ | -------------------------------- |
| `schema`      | `TableColumnItem[]`           | `[]`   | 每项渲染成一个 `ElTableColumn`   |
| `columnProps` | `TableContainerProvideConfig` | `{}`   | 所有列共享的属性，等同于批量传参 |

合并优先级：**`schema` 项 > `columnProps` > `CkConfigProvider` 注入 > `ElTableColumn` 自身默认值**。`schema` 项的 `hidden` 只用于控制该列是否渲染，不会作为属性传给 `ElTableColumn`。

### schema 项

每一项就是一份 `ElTableColumn` 的属性表，另外多了三个自有字段：

| 字段     | 类型               | 说明                                                                     |
| -------- | ------------------ | ------------------------------------------------------------------------ |
| `prop`   | `string`           | 取数用的字段名，同时决定 `slot_${prop}` 插槽是否生效                     |
| `hidden` | `boolean`          | 为真时该列不渲染，等价于 `v-if`；不会作为属性落到 `ElTableColumn` 上     |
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

## 详情：容器 + Schema

详情模块渲染一组键值对。三层各管一件事：`CkDetailContainer` 管标题栏与布局，`CkDetailItemSchema` 管批量渲染，`CkDetailItem` 是真正显示一项的键值对组件——它可以脱离容器与 schema 单独使用。

```vue
<script setup lang="ts">
  import { ref } from 'vue';
  import {
    CkDetailContainer,
    type DetailItemItem,
  } from 'ep-container-kit';

  type Profile = { name: string; age: number; role: string; email: string };
  const profile = ref<Profile>({
    name: '白泽', age: 28, role: '前端工程师', email: 'baize@example.com',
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

完整可运行版本见 `example/src/demos/detail/DetailContainerBasic.vue`。

### CkDetailContainer 属性

| 属性          | 类型               | 默认值  | 说明                                                            |
| ------------- | ------------------ | ------- | --------------------------------------------------------------- |
| `title`       | `string`           | —       | 标题栏文案，也可用 `header` 插槽完全接管                         |
| `width`/`height`/`maxHeight` | `string \| number` | `''` | 容器尺寸，纯数字按 px 处理                                    |
| `vertical`    | `boolean`          | `false` | 改为纵向排列（默认按 `limit` 分列）                             |
| `limit`       | `number`           | `0`     | 每行元素数量，决定子元素默认宽度；`0` 表示不限制                |
| `rowGap`/`columnGap` | `string \| number` | `'10px'` | 行/列间距，等同 CSS `gap`                                  |
| `contentFull` | `boolean`          | `false` | 为 `true` 时去掉内容区默认的 `10px` padding                     |
| `source`      | `AnyRecord`        | `{}`    | 数据源对象，供 `schema` 项按 `prop` 取值                        |
| `schema`      | `DetailItemItem[]` | `[]`    | 详情项配置，逐项渲染成 `CkDetailItem`                           |

容器还提供 `header`（scope 含 `title`）、`default`、`footer` 三个插槽；`titleClass` / `contentClass` / `footerClass` 可给各区域附加 class。

### schema 项与优先级

`DetailItemItem<T>` 只有 6 个自有字段，其余 `DetailItemProps` 配置**必须写在 `item.props` 里**（顶层写不生效）：

| 字段     | 类型               | 说明                                                             |
| -------- | ------------------ | ---------------------------------------------------------------- |
| `prop`   | `string`           | 从 `source` 取值的字段名；同时决定 `slot_${prop}` 定向插槽是否生效 |
| `label`  | `string`           | 标题，是唯一可在顶层简写的 `DetailItemProps` 字段                |
| `hidden` | `boolean`          | 为真时该项不渲染，优先级最高；不会传给 `CkDetailItem`            |
| `props`  | `DetailItemProps`  | 该项专用的 `DetailItem` 属性（字典、枚举、formatter、样式等）     |
| `slots`  | `DetailItemSlots`  | 项级插槽，目前 `default` 参与优先级比较                          |
| `render` | `(data, props, provideProps) => Arrayable<VNode>` | 自定义渲染整项，优先级仅次于 `hidden`      |

合并优先级：**`item.props` > `CkConfigProvider` 的 `detailContainer` 注入 > 组件默认值**。`value` 的取值顺序是 `item.props.value` → `source[item.prop]` → 组件内部值。

### 显隐控制

`hidden` 与 `props.visible` 都能让一项不显示，但语义不同：

| 配置                       | 位置                                 | 行为                                                          |
| -------------------------- | ------------------------------------ | ------------------------------------------------------------- |
| `hidden: true`             | `DetailItemItem` 自有字段            | 等价于 `v-if`，整项不渲染，优先级最高（连 `render` 都会跳过）  |
| `props: { visible: false }` | `DetailItemProps`，需写在 `item.props` 里 | 等价于 `v-show`，节点保留在 DOM 中，仅设置 `display: none` |

```ts
const showPhone = ref(false);
const schema = computed<DetailItemItem<Profile>[]>(() => [
  { prop: 'name', label: '姓名' },
  { prop: 'email', label: '邮箱', hidden: true },             // 彻底移除
  { prop: 'phone', label: '电话', props: { visible: showPhone.value } }, // 响应式隐藏
]);
```

`visible` 缺省为 `true`。它和 `hidden` 都是**逐项控制**，不属于共用展示配置，因此不参与 `CkConfigProvider` 的 `detailContainer` 下发。另外 `v-show` 会接管节点的 inline `display`，若外部已用 `style="display: none"` 隐藏某个 `CkDetailItem`，可能被覆盖——这种情况请直接使用 `visible`。

### 字典映射与枚举查找

`CkDetailItem` 可把原始值转换为展示值，两者都命中时**字典优先于枚举**：

```vue
<script setup lang="ts">
  import { CkDetailItem, ENUM_RAW_ITEM } from 'ep-container-kit';

  const statusEnum = {
    paid: { label: '已支付', value: 'paid', color: 'green' },
    pending: { label: '待支付', value: 'pending', color: 'orange' },
  };
  // 字典由 dicLoader 按需查找，组件本身不依赖任何 store
  const dicLoader = (dicCode: string, value: unknown) => dicStore.getItem(dicCode, value);
</script>

<template>
  <!-- 字典映射 -->
  <CkDetailItem label="状态" value="1" dic-code="pay_status" :dic-loader="dicLoader" />

  <!-- 枚举查找：默认取枚举项的 label -->
  <CkDetailItem label="支付状态" value="paid" :enum-source="statusEnum" />

  <!-- ENUM_RAW_ITEM：拿到整个枚举项，配合插槽自己渲染 -->
  <CkDetailItem label="支付状态" value="paid" :enum-source="statusEnum" :enum-label-prop="ENUM_RAW_ITEM">
    <template #default="{ next }">
      <span :style="{ color: next.color }">{{ next.label }}</span>
    </template>
  </CkDetailItem>
</template>
```

`enumValueProp`（默认 `value`）指定用哪个字段匹配，`enumLabelProp`（默认 `label`）指定显示哪个字段。`ENUM_RAW_ITEM` 是导出的哨兵值，表示直接返回整个枚举项对象——此时必须用 `default` 插槽自行渲染，否则插值会把对象序列化成 JSON 文本。

### formatter 与插槽

`formatter(prev, next, props)` 在字典/枚举查找**之后**调用：`prev` 是原始 `value`，`next` 是查找到的 `dicItem` / `enumItem`（未命中时就是原始值），返回值**限定为字符串**。需要返回 VNode 时请用 `default` 插槽，它接收 `{ next, prev }`：

```vue
<CkDetailItem label="支付状态" value="paid" :enum-source="statusEnum">
  <template #default="{ next, prev }">
    <span class="status" :data-raw="prev">{{ next.label }}</span>
  </template>
</CkDetailItem>
```

插槽作用的两种范围要分清：

| 来源                                   | 作用范围                                     |
| -------------------------------------- | -------------------------------------------- |
| `item.slots.default` / 独立使用时的 `#default` | 只替换 value 区域，label 保留               |
| 模板 `#slot_${prop}` / `item.render`   | 接管整个 `CkDetailItem`，连 label 一起替换   |

`slot_${prop}` 只在对应项有 truthy 的 `prop` 时生效，且优先级最高（高于 `item.render`）；容器上的 `#default` 插槽另有含义——它替换的是整个内容区，而非单项的 value。

---

## 分页

`CkPagination` 封装 Element Plus 的分页器，把「页码 / 每页条数 / 总条数 / 布局」收敛成一个对象，由 `v-model` 进出，列表页只需要关心一处状态。

```vue
<script setup lang="ts">
  import { ref } from 'vue';
  import type { PaginationConfig } from 'ep-container-kit';
  import { CkPagination, getDefaultPaginationConfig } from 'ep-container-kit';

  const list = ref([]);
  // 从工具函数取一份初始配置，避免各处手写字段
  const pagination = ref<PaginationConfig>({
    ...getDefaultPaginationConfig(),
    pageTotal: 0,
  });

  const handleChange = async (config: PaginationConfig) => {
    // config 此时已是最新值，直接用它请求即可
    const res = await fetchList({ current: config.current });
    list.value = res.rows;
    pagination.value.pageTotal = res.total;
  };
</script>

<template>
  <el-table :data="list" />
  <CkPagination v-model="pagination" @change="handleChange" />
</template>
```

### 数据契约

`v-model` 的值为 `PaginationConfig`：

| 字段        | 类型                 | 说明                                                         |
| ----------- | -------------------- | ------------------------------------------------------------ |
| `current`   | `number`             | 当前页码，从 1 开始                                          |
| `pageSize`  | `number`             | 每页条数                                                     |
| `pageSizes` | `number[]`           | 每页条数的可选项，重复项自动去重                             |
| `pageTotal` | `number`             | 数据总条数                                                   |
| `layouts`   | `PaginationLayout[]` | 布局片段，重复项自动去重；支持 `->` 占位与 `slot` 自定义内容 |

### 属性

| 属性           | 类型      | 默认值  | 说明                                                          |
| -------------- | --------- | ------- | ------------------------------------------------------------- |
| `compact`      | `boolean` | `false` | 是否启用紧凑形态；只切换渲染单元，入参不变                    |
| `disabled`     | `boolean` | `false` | 是否禁用分页器                                                |
| `background`   | `boolean` | `true`  | 页码按钮是否带背景色                                          |
| `pagerCount`   | `number`  | `5`     | 页码按钮数量，超过则折叠为省略号，取值 5–21（偶数向上取奇数） |
| `showLoadMore` | `boolean` | `false` | 是否显示「加载更多」与「已加载 / 总数」                       |
| `loadedCount`  | `number`  | `0`     | 已加载条数，配合 `showLoadMore` 判断是否还有更多              |
| `loading`      | `boolean` | `false` | 加载中状态，「加载更多」按钮呈现 loading 且不可点击           |

事件：`change`（参数为最新 `PaginationConfig`）、`loadMore`（点击「加载更多」）。

### 两套基本单元

组件内部有两套「基本单元」：一套是 Element Plus 分页器自带的片段，一套是组件内的等义实现。`compact` 只决定**由哪一套来渲染**——两套消费完全相同的入参，同一份 `PaginationConfig`、同一份 `layouts`，片段名、顺序与含义一一对应：

| 片段     | 非紧凑（Element Plus 单元）  | 紧凑（自研单元）             |
| -------- | ---------------------------- | ---------------------------- |
| `total`  | `Total 100`                  | 同左，跟随 Element Plus 语言 |
| `sizes`  | 每页条数下拉框               | `− 10 条/页 +` 步进器        |
| `prev`   | 上一页图标按钮               | 同左                         |
| `pager`  | 页码 + 折叠省略号            | 同样的折叠规则，尺寸更小     |
| `next`   | 下一页图标按钮               | 同左                         |
| `jumper` | 前往 N 页                    | 同左，输入框更窄             |
| `slot`   | 加载更多 / 已加载 / `#extra` | 同左                         |
| `->`     | 撑开两侧                     | 同左                         |

所以「换形态」不涉及任何参数改写，加一个 `compact` 就够了：

```vue
<!-- 列表页底部：完整分页条 -->
<CkPagination v-model="pagination" @change="fetchList" />

<!-- 下拉面板：同一份配置，只差 compact；面板里没有翻页的位置，所以布局只留条数 -->
<CkPagination
  v-model="pagination"
  compact
  show-load-more
  :loaded-count="list.length"
  :loading="loading"
  @load-more="fetchNextPage"
  @change="resetAndFetch"
/>

<script setup lang="ts">
  const pagination = ref<PaginationConfig>({
    ...getDefaultPaginationConfig(),
    layouts: ['sizes'], // 面板里不需要页码
  });
</script>
```

`layouts` 是唯一的布局声明，两套单元都按它的顺序排布；需要内嵌内容时组件会自动补 `slot` 片段（已经写了的不重复追加），宿主不必自己拼字符串。

步进器按 `pageSizes` 的**数值顺序**移动（与下拉框的展示顺序无关），当前值不在候选列表里时也能正常增减——不存在「两端同时禁用、调不回去」的情况。

`#extra` 插槽可以往同一行里再塞自定义内容（按钮、筛选器），位置在加载更多之后：

```vue
<CkPagination
  v-model="pagination"
  compact
  :layouts="['sizes', 'prev', 'pager', 'next']"
>
  <template #extra>
    <el-button link @click="refresh">刷新</el-button>
  </template>
</CkPagination>
```

### 行为约定

- **就地写回，不派发 `update:modelValue`**：组件直接改 `v-model` 传入对象的 `current` / `pageSize`，与 `CkFormContainer` 的数据写回方式一致。父级持有的是同一个对象引用，因此 `v-model` 照常生效；需要监听变化请用 `@change` 或 `watch` 该对象本身。
- **条数变更回到第一页**：`pageSize` 改变后原页码大概率越界，统一重置 `current = 1`。下拉选择与步进器共用这一条路径。
- **`change` 在 `nextTick` 中派发**：确保回调里读到的配置已是最新值。
- **`loadMore` 只表达意图**：组件不取数，是否还有更多由 `loadedCount < pageTotal` 决定。
- **非紧凑形态直接透传属性**：`size`、`hideOnSinglePage`、`small`、`popperClass` 等未声明的属性会落到分页器根元素上，与直接写 `el-pagination` 等价。紧凑形态是自研单元，不识别这些属性，只接管 `class` 与 `style`。

布局默认右对齐、`min-height: 50px`（紧凑形态为居中、高度贴合内容）。这两项走 CSS 变量，覆盖时不必与组件样式争抢特异性：

| 变量                         | 默认值                          | 说明             |
| ---------------------------- | ------------------------------- | ---------------- |
| `--ck-pagination-justify`    | `flex-end`（紧凑形态 `center`） | 分页条的水平对齐 |
| `--ck-pagination-min-height` | `50px`（紧凑形态 `auto`）       | 分页条最小高度   |

```vue
<CkPagination
  v-model="pagination"
  style="--ck-pagination-justify: flex-start"
/>
```

---

## 树：容器 + 搜索

`CkTreeContainer` 和表格模块一样**不封装 `ElTree`**——树的功能面太广，包一层只会变成负担。容器只解决 `ElTree` 自己做不了的两件事：撑满父级的滚动布局，以及关键词搜索框。`ElTree` 依然由使用者显式提供，放在默认插槽里，并把实例通过 `treeRef` 传回容器。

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

容器与树的分工是这条链路的关键：

- **规则由容器给**：默认插槽暴露的 `filter` 是包装后的过滤方法——传了 `filterMethod` 用外部的，没传则用内部默认实现。把它绑到 `ElTree` 的 `filter-node-method`。
- **实例由外部给**：外部本来就要为 `ElTree` 写 `ref`，把这个 ref 顺手传给 `treeRef`，容器才有实例可调 `filter()`。
- **触发时机可配置**：`filterAuto` 为 `true`（默认）时，搜索框每次输入（以及点击清空）容器自动调用 `treeRef.filter(value)`；为 `false` 时容器不介入，由外部用自己的 ref 在合适时机调用。

### CkTreeContainer 属性

| 属性           | 类型                            | 默认值  | 说明                                                             |
| -------------- | ------------------------------- | ------- | ---------------------------------------------------------------- |
| `treeRef`      | `InstanceType<typeof ElTree>`   | —       | 外部 `ElTree` 实例，容器用它调用 `filter()`                      |
| `filterMethod` | `TreeContainerFilter`           | —       | 自定义节点过滤方法；不传则使用内部默认实现                       |
| `filterAuto`   | `boolean`                       | `true`  | 搜索框变化时是否由容器自动调用 `treeRef.filter(value)`           |

未声明的属性（`class`、`style` 等）透传到容器根元素。

### 默认插槽

| 参数     | 类型                  | 说明                                                     |
| -------- | --------------------- | -------------------------------------------------------- |
| `filter` | `TreeContainerFilter` | 包装后的过滤方法，绑到 `ElTree` 的 `filter-node-method`  |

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

需要自定义规则时传 `filterMethod`，三个参数都能拿到：

```vue
<script setup lang="ts">
  import { ref } from 'vue';
  import { ElTree } from 'element-plus';
  import { CkTreeContainer, type TreeContainerFilter } from 'ep-container-kit';

  const treeRef = ref<InstanceType<typeof ElTree>>();
  const data = [/* 同上 */];

  // 只匹配名称，同时把编号也纳入搜索
  const filterMethod: TreeContainerFilter = (value, data, node) => {
    if (!value) return true;
    return (
      String(node.label).includes(value) ||
      String(data.code ?? '').includes(value)
    );
  };
</script>

<template>
  <CkTreeContainer :tree-ref="treeRef" :filter-method="filterMethod">
    <template #default="{ filter }">
      <ElTree ref="treeRef" :data="data" :filter-node-method="filter" />
    </template>
  </CkTreeContainer>
</template>
```

`filterMethod` 少于三个参数也兼容（TS 允许参数更少的函数赋给签名更多的类型）。

### 行为约定

- **清空即恢复全部**：搜索框带 `clearable`，点击 × 会触发 `input("")`，经 `treeRef.filter("")` 走到默认实现的 `if (!value) return true`，所有节点重新显示。
- **`filterAuto=false` 不接管过滤**：容器只提供搜索框与 `filter` 方法，不自动调用 `treeRef.filter`。适合自己做防抖、远程搜索或在别处触发过滤的场景。
- **不参与全局配置**：树容器没有 provide 契约，不受 `CkConfigProvider` 下发影响。
- **布局**：容器是 `display: flex` 纵向布局，`height: 100%`；内容区 `flex: 1` 且 `overflow: auto`，树在内容区内滚动。要让它真正限制高度，父级需有确定高度。

---

## 全局配置：表单项、表格列与详情项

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
  >
    <router-view />
  </CkConfigProvider>
</template>
```

优先级：**组件显式传入 > `CkConfigProvider` 注入 > 组件默认值**。在 `CkFormContainer` / `CkFormItem` 上显式传对应 prop 即可覆盖全局配置。

| 配置项          | 说明                                                      |
| --------------- | --------------------------------------------------------- |
| `vertical`      | 是否垂直布局（仅影响 `CkFormContainer` 的直接子元素排列） |
| `labelWidth`    | 标签宽度                                                  |
| `labelPosition` | 标签对齐方式（`left` / `right` / `top`）                  |
| `itemMinWidth`  | 表单项最小宽度                                            |
| `itemMaxWidth`  | 表单项最大宽度                                            |

`CkConfigProvider` 本身就是一个 `el-config-provider`，其余属性（`size`、`locale`、`zIndex` 等）会原样透传。

### 表格列：tableContainer

`tableContainer` 接受的键与 `ElTableColumn` 的属性一一对应，下发给其下所有 `CkTableColumnSchema`。由于组件库不封装 `Table` 与 `TableColumn`，这份配置**只作用于 `ElTableColumn`**。

```vue
<CkConfigProvider
  :table-container="{ align: 'center', showOverflowTooltip: true }"
>
  <router-view />
</CkConfigProvider>
```

`prop` / `property` / `label` / `hidden` 是每列各自不同的属性，不会参与下发；其余键按 `TABLE_CONTAINER_PROVIDE_KEYS` 逐项与组件值比对，因此**优先级是 `CkTableColumnSchema` 的 `columnProps` > 注入值 > 默认值**——想局部改回某个值，在 `columnProps` 里重写即可，不必绕开 `CkConfigProvider`。

### 详情项：detailContainer

`detailContainer` 下发详情项共用的展示配置，覆盖标签、内容与字典/枚举的字段名，经 `CkDetailContainer` / `CkDetailItemSchema` 转发到其下所有 `CkDetailItem`。

```vue
<CkConfigProvider
  :detail-container="{
    labelWidth: '96px',
    labelPosition: 'right',
    valueEllipsis: true,
  }"
>
  <router-view />
</CkConfigProvider>
```

可下发的键共 10 个：`labelClass`、`labelWidth`、`labelPosition`、`labelWrap`、`valueClass`、`valueEllipsis`、`dicLoader`、`dicLabelProp`、`enumValueProp`、`enumLabelProp`。`label` / `value` / `prop` / `hidden` / `visible` 这类每项各自不同的属性不参与下发；优先级同样是**组件值 > 注入值 > 默认值**——局部要改就在该项的 `item.props` 里重写。

完整示例见 `example/src/demos/config/ConfigProviderDetail.vue`。

---

## 工具函数与类型

组件库内部的公共工具同样对外导出，全部为无副作用纯函数：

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
} from 'ep-container-kit';
```

常量与 InjectionKey：

```ts
import {
  CONTAINER_PREFIX, // 'Ck'
  buildComponentName,
  FORM_CONTAINER_PROVIDER,
  FORM_CONTAINER_PROVIDE_KEYS,
  ENUM_RAW_ITEM, // 详情项：直接返回整个枚举项对象的哨兵值
  CHANGE_EVENT,
  UPDATE_MODEL_EVENT,
  INPUT_EVENT,
  CONFIRM_EVENT,
  SUCCESS_EVENT,
} from 'ep-container-kit';
```

类型：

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
  DetailItemItem, // 详情项配置：prop 受业务数据类型约束
  DetailItemProps,
  DetailContainerProvideConfig,
  DetailItemSlots,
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
  // { prop: 'name', ... }  // 编译期报错：'name' 不在 UserForm 中
];
```

### 事件类型：元组 ↔ 函数签名

Vue 的 `defineEmits` 支持两种声明形态：**参数元组**（`{ submit: [] }`）与**函数签名**（`{ submit(): void }`）。本库统一用元组声明事件，两个方向各有一个工具类型可以互转：

```ts
import type { EmitsToTuples, TuplesToEmits } from 'ep-container-kit';

// 函数签名 → 参数元组：元组形态可直接交给 defineEmits
type Emits = {
  submit: () => void;
  validate: (prop: string, ok: boolean) => void;
};
type EmitsTuple = EmitsToTuples<Emits>; // { submit: []; validate: [prop: string, ok: boolean] }

// 参数元组 → 函数签名：用于标注监听器、组件实例方法等
type Listeners = TuplesToEmits<EmitsTuple>; // { submit: () => void; validate: (prop: string, ok: boolean) => void }
```

`FormContainerEmits` 正是这样推导出来的——`TuplesToEmits<FormContainerEmitsTuple>`。监听器用同一个工具标注，参数顺序与 emit 声明天然一致：

```ts
import type { FormContainerEmitsTuple, TuplesToEmits } from 'ep-container-kit';

type ValidateListener = TuplesToEmits<FormContainerEmitsTuple>['validate'];

const handleValidate: ValidateListener = (prop, isValid, message) => {
  // prop / isValid / message 均由元组声明推导，顺序写错会直接报错
};
```

两者都是同态映射，成员的 `?` 可选性与 JSDoc 注释会被原样保留；只需关注「元组 ↔ 函数」这一层转换，不必维护两份事件声明。

---

## 目录结构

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

### 路径约定

与 Element Plus 一致：

- **包内引用用相对路径**，且省略 `.ts` 扩展名（`.vue` 保留）：`import { isObject } from './types'`
- **跨包引用用包名**：`import { withInstall } from '@ep-container-kit/utils'`
- 解析分两层：pnpm workspace 软链（`node_modules/@ep-container-kit/*`）为主，`tsconfig.json` 的 `paths` 仅为 `pnpm install` 之前的编辑器兜底
- 不再需要 `vite.config.ts` 里的 `resolve.alias`——包名即真相，改目录/改名不会断链

包依赖是单向 DAG，无循环：

```text
types ← constants ← utils ← components ← ep-container-kit
```

`types` 不依赖任何具体组件：provide 契约（`FormContainerProvideConfig`、`FORM_CONTAINER_PROVIDER`、`FORM_CONTAINER_PROVIDE_KEYS`）按域放在所属组件内，见 `components/form-container/src/provide.ts`。

---

## 本地开发

```bash
pnpm install

pnpm dev         # 启动 example（http://localhost:5173）
pnpm type-check  # vue-tsc + tsc 双项目类型检查
pnpm lint        # oxlint + eslint --fix
pnpm format      # prettier
pnpm test:unit   # vitest（example/src/**/__tests__）
pnpm build       # 构建组件库到 packages/ep-container-kit/dist
```

`example/vite.config.ts` 把 `ep-container-kit` 别名指向源码，所以改组件源码无需先 build 即可热更新。

> **测试环境注意**：`example/vitest.config.ts` 里对 `element-plus` 与 `async-validator` 配置了
> `server.deps.inline`。二者默认会被 vitest 外部化交给 Node 加载，而 element-plus 内部
> `import AsyncValidator from 'async-validator'` 会拿到 CJS 的 `{ default: fn }` 对象而非构造函数，
> `new AsyncValidator()` 抛错后被吞掉，表现为 `form.validate()` 永远 resolve 成 `true`、
> 校验失败用例静默通过。新增测试依赖时若遇到类似"断言不生效"，优先检查这里。

### 构建产物

```text
packages/ep-container-kit/dist/
├── index.mjs   # ESM
├── index.cjs   # CJS
├── index.d.ts  # 单文件类型声明（已内联全部内部类型，无 @ep-container-kit/* 泄漏）
└── index.css   # 组件样式 + 工具类
```

### 发布

```bash
pnpm build
cd packages/ep-container-kit
npm publish        # publishConfig.access = public
```

`prepublishOnly` 已挂 `pnpm build`，即使跳过手动 build，发布前也会自动构建一次。

`files` 仅包含 `dist`、`README.md`、`LICENSE`。`vue`、`element-plus`、`@element-plus/icons-vue` 为 peerDependencies，不会被打入产物。

---

## 后续规划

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

## 常见问题

**Q：样式没生效怎么办？**

确认已引入 `ep-container-kit/dist/index.css`，同时确认 Element Plus 自身的样式也已引入。`col` 占列依赖 `index.css` 里的 `column-N` 工具类。

**Q：`defineProps` 为什么是运行时声明而不是类型声明？**

`FormItemProps` 是 20 个成员的判别联合，`defineProps<T>()` 要求 `@vue/compiler-sfc` 在构建期把它翻译成运行时 props，解析该联合会无限递归（`RangeError: Maximum call stack size exceeded`）。因此 `CkFormItem` / `CkFormItemSchema` 显式声明运行时 props，再断言回类型，对外暴露的 Schema 类型不受影响。

**Q：`CkTableColumnSchema` 为什么不直接支持 `align`、`width` 这些 `ElTableColumn` 的属性，而要多包一层 `columnProps`？**

两个原因：

1. `@vue/compiler-sfc` 无法把 `ComponentProps<typeof ElTableColumn>` 这类泛型 SFC 的条件类型展开成运行时 props 声明，`defineProps<TableColumnProps>()` 会直接报 `Failed to resolve extends base type`，组件编译不过。
2. 即使能展开，平铺之后所有 Boolean 属性都会在缺席时被 Vue 隐式补成 `false`，反过来盖掉 `ElTableColumn` 自己的默认值——例如 `resizable`、`filterMultiple` 本该是 `true`。

收进 `columnProps` 后这两个问题都不存在：props 声明保持简单，Boolean 属性完全交给 `ElTableColumn` 自己处理默认值。

**Q：为什么组件的默认值要写成工厂函数？`BaseDefaultPropsSource` 是什么？**

`withDefaults` 第二个参数的类型是 Vue 的 `InferDefaults<T>`：原始类型（`string` / `number` / `boolean` 等）允许直接写裸值，**对象与数组必须写成工厂函数**。这不是风格偏好——裸对象默认值会被所有组件实例共享，实例 A 改了它，实例 B 也会看到；工厂函数才能保证每个实例各拿一份新对象。

`BaseDefaultPropsSource<T>` 是这条规则的类型表达：按成员逐个判断，对象/数组要求工厂、原始值要求裸值，写错在编译期就会报错。占位表另有 `BaseDefaultPropsHolder<T>`，它只允许 `undefined`——占位表不承担提供默认值的职责，写死值会直接编译报错。

两个常量因此都是「源形态」，区别只在交给谁：

| 常量                             | 类型                        | 交给谁                                             | 求值时机               |
| -------------------------------- | --------------------------- | -------------------------------------------------- | ---------------------- |
| `COMPONENT_DEFAULT_PROPS_HOLDER` | `BaseDefaultPropsHolder<T>` | `withDefaults` 第二参数                            | Vue 对每个实例调用工厂 |
| `COMPONENT_DEFAULT_PROPS`        | `BaseDefaultPropsSource<T>` | 组件 `setup` 顶层调 `buildPropsDefaultValues(...)` | 每个实例各求值一次     |

**`COMPONENT_DEFAULT_PROPS` 不能在模块顶层求值**。写成 `export const COMPONENT_DEFAULT_PROPS = buildPropsDefaultValues({ ... })` 时工厂只跑一次，结果成为跨实例共享的单例，宿主或兄弟实例改动其中的对象/数组就会互相污染。正确写法是把它保留为源，在 `setup` 顶层求值：

```ts
// src/xxx.ts
export const COMPONENT_DEFAULT_PROPS: BaseDefaultPropsSource<XxxProps> = {
  rules: () => [], // 工厂原样保留，此处不求值
};

// src/xxx.vue
const defaultProps = buildPropsDefaultValues<XxxProps>(COMPONENT_DEFAULT_PROPS);
```

**Q：`COMPONENT_DEFAULT_PROPS_HOLDER` 是干什么用的？**

Vue 对 Boolean prop 的隐式缺省只在「没传入 **且** 没有声明 `default`」时补 `false`。于是「调用方没传」和「调用方传了 `false`」在组件里长得一模一样，都会以 `false` 的身份进入 `filterNullishProps` 之后的合并对象，把本应生效的默认值或上层注入值盖掉。

`COMPONENT_DEFAULT_PROPS_HOLDER` 就是给这类 prop 显式写 `default: undefined`：没传入时保持 `undefined`，被 `filterNullishProps` 过滤掉，合并时自然让位；传 `false` 时才真正覆盖。这两份值由 `getPropsDefaultValue(ElXxx.props)` 一次拆出——`defaultProps` 收真实默认值，`holderProps` 收无默认值的 Boolean 的 `undefined` 占位。

**Q：为什么 `class` 和事件落在了内层 `el-form-item` 上？**

`CkFormItem` / `CkFormItemSchema` 关闭了属性自动继承（根节点是动态 component，没有天然的透传目标），改为把 `class`、`style`、事件、原生属性手动合并到内部 `el-form-item` 的 props 上，行为与直接写 Element Plus 一致。`CkFormContainer` 也关闭了自动继承：它的 `$attrs` 里可能混着 `:model` 这类与内部绑定重名的属性，自动继承的合并顺序由 Vue 运行时决定、`$attrs` 会覆盖显式绑定，所以改为手动按 `$attrs` → `el-form` 白名单 props → `:model="v-model 的值"` 的顺序绑定，数据源始终以 `v-model` 为准。

**Q：`CkFormContainer` 的默认插槽会覆盖 schema 渲染吗？**

会。`<slot>` 的内容优先于 schema：传了默认插槽就完全由你接管渲染，`schema` 只在没有默认插槽时生效。

**Q：和 Element Plus 版本升级冲突吗？**

本库只使用 Element Plus 公开的组件与类型导出，不侵入内部实现。小版本升级通常无需改动，大版本请留意其 Breaking Changes。

---

## 贡献

提交 PR 前请确认：`pnpm type-check`、`pnpm lint`、`pnpm test:unit`、`pnpm build` 全部通过。

---

## 许可证

[MIT](./LICENSE)

---

## 声明

本项目是基于 Element Plus 生态的第三方容器组件封装，与 Element Plus 官方团队**无任何隶属或合作关系**。项目名称中的 `ep` 为社区通用缩写，不构成对任何商标的使用主张。

Element Plus 版权归其作者及贡献者所有，遵循 [MIT License](https://github.com/element-plus/element-plus/blob/dev/LICENSE)。
