import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import { cn } from "@/lib/utils";

interface FloatingFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  type?: React.HTMLInputTypeAttribute;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: string;
  onInputChange?: (value: string) => void;
  hidePasswordToggle?: boolean;
  className?: string;
}

export function FloatingField<T extends FieldValues>({
  name,
  control,
  label,
  type = "text",
  disabled,
  required,
  autoComplete,
  onInputChange,
  hidePasswordToggle,
  className,
}: FloatingFieldProps<T>) {
  const { field, fieldState } = useController({ name, control });
  const boxRef = React.useRef<HTMLDivElement>(null);
  const spanRef = React.useRef<HTMLSpanElement>(null);
  const [floatX, setFloatX] = React.useState(113);
  const [showPassword, setShowPassword] = React.useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  React.useLayoutEffect(() => {
    const box = boxRef.current;
    const span = spanRef.current;
    if (!box || !span) return;
    setFloatX(Math.max(box.offsetWidth - span.offsetWidth - 12, 0));
  }, [label]);

  return (
    <div className={cn("flex flex-col items-start", className)}>
      <div
        ref={boxRef}
        className="auth-inputBox"
        style={{ "--float-x": `${floatX}px` } as React.CSSProperties}
      >
        <input
          {...field}
          id={name}
          type={inputType}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={Boolean(fieldState.error)}
          className={isPassword && !hidePasswordToggle ? "auth-password-input" : undefined}
          onChange={(event) => {
            const value = event.target.value;
            field.onChange(onInputChange ? onInputChange(value) : value);
          }}
        />
        {isPassword && !hidePasswordToggle ? (
          <button
            type="button"
            tabIndex={-1}
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#000] opacity-60 transition-opacity hover:opacity-100 focus:outline-none"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        ) : null}
        <span ref={spanRef}>{label}</span>
      </div>
      {fieldState.error ? (
        <p className="auth-error">{fieldState.error.message}</p>
      ) : null}
    </div>
  );
}
