import { localeContextKey } from 'element-plus';
import type { Language } from 'element-plus/es/locale';
import zhCn from 'element-plus/es/locale/lang/zh-cn';
import { computed, inject, ref, type ComputedRef } from 'vue';
import { dictionaries, resolveName } from './registry';
import type { CkLocaleMessages, CkLocaleName, CkNamespace } from './types';

/**
 * 按命名空间获取组件库文案。
 *
 * @description 语言源与 Element Plus 共用：宿主经 `CkConfigProvider` / `ElConfigProvider`
 * 的 `locale` 切换语言，本 composable 通过 EP 的 `localeContextKey` 读取，
 * 因此 EP 组件与组件库文案会同步切换，互不干扰。
 *
 * 目前仅支持 `zh-cn` / `en`，默认中文；其余语言回退中文。
 * 全部文案由组件库自己的词典提供，不复用 Element Plus 的词条，避免词条键与插值变量耦合。
 *
 * @param namespace 组件命名空间，对应 {@link CkLocaleMessages} 的键
 */
export const useCkLocale = <N extends CkNamespace>(namespace: N) => {
  // 无 Provider 时回退中文，保持组件默认展示不变
  const locale = inject(localeContextKey, ref<Language | undefined>(zhCn));

  /**
   * 当前语言，已收窄到组件库支持的范围
   */
  const name: ComputedRef<CkLocaleName> = computed(() =>
    resolveName(locale.value?.name),
  );

  /**
   * 当前命名空间下的词典
   */
  const messages = computed(() => dictionaries[name.value][namespace]);

  /**
   * 读取组件库文案，支持 `{key}` 占位符插值。
   *
   * @description key 限定在当前命名空间的契约内，拼错会在编译期报错。
   * @param key 文案 key
   * @param params 占位符参数，如 `{ total: 100 }` 替换文案中的 `{total}`
   */
  const t = (
    key: keyof CkLocaleMessages[N],
    params?: Record<string, string | number>,
  ): string => {
    // key 受 CkLocaleMessages 约束，词典也在编译期校验过完整性，必然存在
    const message = (messages.value as Record<string, string>)[key as string]!;
    if (!params) {
      return message;
    }

    let result = message;
    for (const [name, value] of Object.entries(params)) {
      result = result.split(`{${name}}`).join(String(value));
    }
    return result;
  };

  return { name, t };
};
