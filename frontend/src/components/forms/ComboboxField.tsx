import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import { Combobox, type ComboboxOption } from "./Combobox";
import { FieldWrapper } from "./FieldWrapper";

interface ComboboxFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  options: ComboboxOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export function ComboboxField<T extends FieldValues>({
  name,
  control,
  label,
  options,
  placeholder,
  searchPlaceholder,
  emptyText,
  disabled,
  required,
  className,
}: ComboboxFieldProps<T>) {
  const { field, fieldState } = useController({ name, control });

  return (
    <FieldWrapper
      label={label}
      htmlFor={name}
      required={required}
      error={fieldState.error?.message}
      className={className}
    >
      <Combobox
        value={field.value ?? undefined}
        onValueChange={field.onChange}
        options={options}
        placeholder={placeholder}
        searchPlaceholder={searchPlaceholder}
        emptyText={emptyText}
        disabled={disabled}
      />
    </FieldWrapper>
  );
}
