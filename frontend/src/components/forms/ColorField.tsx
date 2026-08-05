import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { Check } from "lucide-react";

import { Input } from "@/components/ui/input";
import { FieldWrapper } from "./FieldWrapper";
import { cn } from "@/lib/utils";

const PRESET_COLORS = [
  "#3b82f6",
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#ec4899",
  "#f43f5e",
  "#ef4444",
  "#f97316",
  "#f59e0b",
  "#eab308",
  "#84cc16",
  "#22c55e",
  "#10b981",
  "#14b8a6",
  "#06b6d4",
  "#0ea5e9",
  "#64748b",
  "#334155",
];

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
      label={label}
      htmlFor={name}
      required={required}
      error={fieldState.error?.message}
      className={className}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              disabled={disabled}
              onClick={() => field.onChange(color)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-input transition-transform hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: color }}
              aria-label={`Select color ${color}`}
            >
              {value.toLowerCase() === color ? (
                <Check className="h-4 w-4 text-white" />
              ) : null}
            </button>
          ))}
        </div>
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
