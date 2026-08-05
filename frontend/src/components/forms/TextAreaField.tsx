import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import { Textarea } from "@/components/ui/textarea";
import { FieldWrapper } from "./FieldWrapper";

interface TextAreaFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export function TextAreaField<T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  rows = 3,
  disabled,
  required,
  className,
}: TextAreaFieldProps<T>) {
  const { field, fieldState } = useController({ name, control });

  return (
    <FieldWrapper
      label={label}
      htmlFor={name}
      required={required}
      error={fieldState.error?.message}
      className={className}
    >
      <Textarea
        id={name}
        {...field}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        aria-invalid={Boolean(fieldState.error)}
      />
    </FieldWrapper>
  );
}
