import * as React from "react";
import {
  useController,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

interface FloatingFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  type?: React.HTMLInputTypeAttribute;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: string;
  onInputChange?: (value: string) => void;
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
}: FloatingFieldProps<T>) {
  const { field, fieldState } = useController({ name, control });
  const boxRef = React.useRef<HTMLDivElement>(null);
  const spanRef = React.useRef<HTMLSpanElement>(null);
  const [floatX, setFloatX] = React.useState(113);

  React.useLayoutEffect(() => {
    const box = boxRef.current;
    const span = spanRef.current;
    if (!box || !span) return;
    setFloatX(Math.max(box.offsetWidth - span.offsetWidth - 12, 0));
  }, [label]);

  return (
    <div className="flex flex-col items-start">
      <div
        ref={boxRef}
        className="auth-inputBox"
        style={{ "--float-x": `${floatX}px` } as React.CSSProperties}
      >
        <input
          {...field}
          id={name}
          type={type}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={Boolean(fieldState.error)}
          onChange={(event) => {
            const value = event.target.value;
            field.onChange(onInputChange ? onInputChange(value) : value);
          }}
        />
        <span ref={spanRef}>{label}</span>
      </div>
      {fieldState.error ? (
        <p className="auth-error">{fieldState.error.message}</p>
      ) : null}
    </div>
  );
}
