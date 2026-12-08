import * as React from "react";

export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
}): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [internal, setInternal] = React.useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const onChangeRef = React.useRef(onChange);
  onChangeRef.current = onChange;
  const currentRef = React.useRef(current);
  currentRef.current = current;

  const setValue = React.useCallback<React.Dispatch<React.SetStateAction<T>>>(
    (next) => {
      const resolved =
        typeof next === "function"
          ? (next as (prev: T) => T)(currentRef.current)
          : next;
      if (!isControlled) {
        setInternal(resolved);
      }
      if (!Object.is(resolved, currentRef.current)) {
        onChangeRef.current?.(resolved);
      }
    },
    [isControlled],
  );

  return [current, setValue];
}
