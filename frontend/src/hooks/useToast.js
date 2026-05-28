import { useMemo } from "react";
import { useDispatch } from "react-redux";
import { addToast } from "../store/uiSlice";

export function useToast() {
  const dispatch = useDispatch();

  return useMemo(
    () => ({
      success: (message) => dispatch(addToast(message, "success")),
      error: (message) => dispatch(addToast(message, "error")),
      info: (message) => dispatch(addToast(message, "info")),
    }),
    [dispatch],
  );
}
