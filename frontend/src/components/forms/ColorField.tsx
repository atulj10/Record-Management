import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import { Input } from "@/components/ui/input";
import { FieldWrapper } from "./FieldWrapper";
import { ColorSwatches } from "./ColorSwatches";
import { cn } from "@/lib/utils";

interface ColorFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export function ColorField<T extends FieldValues>({
  name,
  control,
  label,
  disabled,
  required,
  className,
}: ColorFieldProps<T>) {
  const { field, fieldState } = useController({ name, control });
  const value = typeof field.value === "string" ? field.value : "";
  const isValidHex = /^#[0-9a-fA-F]{6}$/.test(value);

  return (
    <FieldWrapper
      // label={label}
      htmlFor={name}
      required={required}
      error={fieldState.error?.message}
      className={className}
    >
      <div className="space-y-4">
        <ColorSwatches
          value={value}
          onChange={field.onChange}
          disabled={disabled}
        />
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={isValidHex ? value : "#3b82f6"}
            onChange={(event) => field.onChange(event.target.value)}
            disabled={disabled}
            className="h-9 w-12 cursor-pointer rounded-md border border-input bg-background disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Custom color"
          />
          <Input
            id={name}
            value={value}
            onChange={(event) => field.onChange(event.target.value)}
            placeholder="#3b82f6"
            disabled={disabled}
            className={cn("flex-1", !isValidHex && value ? "border-destructive" : "")}
          />
        </div>
      </div>
    </FieldWrapper>
  );
}
