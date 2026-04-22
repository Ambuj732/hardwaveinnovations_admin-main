export const findLabel = (
  arr: Record<string, string>[],
  id: string
): string => {
  if (Array.isArray(arr) && arr.length > 0) {
    const labelValue = arr.find((item) => item && item.value === id);
    return labelValue ? labelValue.label || "" : "";
  }
  return "";
};
