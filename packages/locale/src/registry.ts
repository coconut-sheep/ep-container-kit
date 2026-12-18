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
 * 把 EP 的 `Language.name`（string）收窄到组件库支持的语言。
 *
 * @description 目前仅支持 `zh-cn` / `en`，其余语言一律回退到默认的中文简体。
 */
export const resolveName = (name?: string): CkLocaleName => {
  return name === 'en' ? 'en' : 'zh-cn';
};
