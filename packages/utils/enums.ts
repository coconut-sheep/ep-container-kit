import type { AnyRecord, AnyValue } from '@ep-container-kit/types';

/**
 * 判断一个输入是否为枚举中的合法值。
 * @param enumSource 枚举对象
 * @param value 待判断的值
 * @param prop 枚举值属性名
 */
export const isEnumValue = <
  EnumSource extends AnyRecord,
  EnumKey extends keyof EnumSource,
  EnumValue extends EnumSource[EnumKey],
  EnumProp extends keyof EnumValue,
>(
  enumSource: EnumSource,
  value: AnyValue,
  prop: EnumProp | undefined = 'value' as EnumProp,
) => {
  return Object.values(enumSource).some((item) => {
    if (!prop) {
      return item == value;
    }

    return item[prop] == value;
  });
};

/**
 * 根据枚举值获取枚举值
 * @param enumSource 枚举对象
 * @param value 枚举值
 * @param [prop="value"] 枚举值属性名
 */
export const getEnumValue = <
  EnumSource extends AnyRecord,
  EnumKey extends keyof EnumSource,
  EnumValue extends EnumSource[EnumKey],
  EnumProp extends keyof EnumValue,
>(
  enumSource: EnumSource,
  value: AnyValue,
  prop: EnumProp | undefined = 'value' as EnumProp,
): EnumValue | undefined => {
  for (const enumKey of Object.keys(enumSource)) {
    const enumValue = enumSource[enumKey];
    const targetValue = prop == undefined ? enumValue : enumValue[prop];
    if (targetValue == value) {
      return enumValue;
    }
  }
  return undefined;
};

/**
 * 根据枚举值属性名和枚举值数组过滤枚举值
 * @param enumSource 枚举对象
 * @param value 枚举值数组
 * @param [prop=undefined] 枚举值属性名
 * @param [include=true] 是否包含 (true:包含，false:不包含)
 * @returns 过滤后的枚举对象，键保持与 `EnumSource` 一致
 */
export const filterEnumValue = <
  EnumSource extends AnyRecord,
  EnumProp extends keyof EnumSource[string],
>(
  enumSource: EnumSource,
  value: AnyValue[],
  prop: EnumProp | undefined = undefined,
  include: boolean = true,
): Partial<EnumSource> => {
  const result: Partial<EnumSource> = {};
  for (const enumKey of Object.keys(enumSource) as (keyof EnumSource)[]) {
    const enumValue = enumSource[enumKey];
    const targetValue = prop == undefined ? enumValue : enumValue[prop];
    if (include == value.includes(targetValue)) {
      result[enumKey] = enumValue;
    }
  }
  return result;
};
