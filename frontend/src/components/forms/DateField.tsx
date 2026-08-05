import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import { Input } from "@/components/ui/input";
import { FieldWrapper } from "./FieldWrapper";

interface DateFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  disabled?: boolean;
  required?: boolean;
  min?: string;
  max?: string;
  className?: string;
}

export function DateField<T extends FieldValues>({
  name,
  control,
  label,
  disabled,
  required,
  min,
  max,
  className,
}: DateFieldProps<T>) {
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
        type="date"
        disabled={disabled}
        min={min}
        max={max}
        aria-invalid={Boolean(fieldState.error)}
      />
    </FieldWrapper>
  );
}
