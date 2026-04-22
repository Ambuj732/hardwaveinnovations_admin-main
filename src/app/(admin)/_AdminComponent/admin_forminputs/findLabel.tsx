export const findLabel = (
  arr: { value: string | number; label: string }[],
  id: string | number | undefined
) => {
  if (Array.isArray(arr) && arr.length > 0) {
    const labelValue = arr.find(
      (item: { value: string | number; label: string }) =>
        item && item.value === id
    );
    return labelValue ? labelValue.label || "" : "";
  }
  return "";
};
