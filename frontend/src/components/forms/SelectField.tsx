import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FieldWrapper } from "./FieldWrapper";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  onValueChange?: (value: string) => void;
}

export function SelectField<T extends FieldValues>({
  name,
  control,
  label,
  options,
  placeholder = "Select an option",
  disabled,
  required,
  className,
  onValueChange,
}: SelectFieldProps<T>) {
  const { field, fieldState } = useController({ name, control });

  return (
    <FieldWrapper
      label={label}
      htmlFor={name}
      required={required}
      error={fieldState.error?.message}
      className={className}
    >
      <Select
        value={field.value ?? undefined}
        onValueChange={(value) => {
          field.onChange(value);
          onValueChange?.(value);
        }}
        disabled={disabled}
      >
        <SelectTrigger id={name} aria-invalid={Boolean(fieldState.error)}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FieldWrapper>
  );
}
