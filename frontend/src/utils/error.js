export function getErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  const validationError = error.response?.data?.errors?.[0]?.msg;
  return validationError || error.response?.data?.message || fallback;
}
