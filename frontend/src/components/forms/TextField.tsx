import * as React from "react";
import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import { Input } from "@/components/ui/input";
import { FieldWrapper } from "./FieldWrapper";

interface TextFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: string;
  min?: number | string;
  max?: number | string;
  step?: number | string;
  className?: string;
  onInputChange?: (value: string) => void;
}

export function TextField<T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = "text",
  disabled,
  required,
  autoComplete,
  min,
  max,
  step,
  className,
  onInputChange,
}: TextFieldProps<T>) {
  const { field, fieldState } = useController({ name, control });

  return (
    <FieldWrapper
      label={label}
      htmlFor={name}
      required={required}
      error={fieldState.error?.message}
      className={className}
    >
      <Input
        id={name}
        {...field}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete={autoComplete}
        min={min}
        max={max}
        step={step}
        aria-invalid={Boolean(fieldState.error)}
        onChange={(event) => {
          const value = event.target.value;
          field.onChange(onInputChange ? onInputChange(value) : value);
        }}
      />
    </FieldWrapper>
  );
}
