import en from './lang/en';
import zhCn from './lang/zh-cn';
import type { CkLocaleMessages, CkLocaleName } from './types';

/**
 * 组件库词典注册表。
 *
 * @description 语言与词典一一对应；新增语言或漏注册语言都会在编译期报错。
 */
export const dictionaries = {
  'zh-cn': zhCn,
  en,
} satisfies Record<CkLocaleName, CkLocaleMessages>;

/**
 * 各命名空间可直接复用 Element Plus 的词条 key。
 *
 * @description 值是 EP 语言包中 `el.<命名空间>.<key>` 的 key 名，
 * 由 `te()` 拼成完整路径读取 EP 词典。这里用手写白名单做字面量约束，
 * 而不是 EP 的 `LocaleKeys`——后者末尾并了 `string`，拼错 key 也不会报错。
 * 若某个组件没有可复用的 EP 词条，声明为空数组即可。
 */
export const epKeys = {
  pagination: ['total', 'pagesize', 'goto', 'currentPage', 'prev', 'next'],
} as const satisfies Record<keyof CkLocaleMessages, readonly string[]>;

/**
 * 把 EP 的 `Language.name`（string）收窄到组件库支持的语言。
 *
 * @description 目前仅支持 `zh-cn` / `en`，其余语言一律回退到默认的中文简体。
 */
export const resolveName = (name?: string): CkLocaleName => {
  return name === 'en' ? 'en' : 'zh-cn';
};
