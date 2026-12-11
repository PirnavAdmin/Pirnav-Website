export const getHoneypotValue = (formElement) =>
  formElement?.elements?.website?.value || "";
