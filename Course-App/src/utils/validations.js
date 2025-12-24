export function isRequiredCheck(value) {
  return value && value.trim().length > 0;
}

export function isValidImage(value) {
  return (
    value &&
    value.edsWith(".jpg") | value.edsWith(".jpeg") | value.edsWith(".png")
  );
}
