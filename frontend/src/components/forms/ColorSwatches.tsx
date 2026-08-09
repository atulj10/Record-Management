import * as React from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const COLOR_PRESETS = [
  "#e11d48",
  "#f472b6",
  "#fb923c",
  "#facc15",
  "#84cc16",
  "#10b981",
  "#0ea5e9",
  "#3b82f6",
  "#8b5cf6",
  "#a78bfa",
];

interface ColorSwatchesProps {
  value: string;
  onChange: (color: string) => void;
  disabled?: boolean;
  className?: string;
}

export function ColorSwatches({
  value,
  onChange,
  disabled,
  className,
}: ColorSwatchesProps) {
  return (
    <div className={cn("container-items", className)}>
      {COLOR_PRESETS.map((color) => {
        const selected = value.toLowerCase() === color;
        return (
          <button
            key={color}
            type="button"
            disabled={disabled}
            className="item-color"
            style={{ "--color": color } as React.CSSProperties}
            aria-color={color}
            aria-label={`Select color ${color}`}
            aria-pressed={selected}
            onClick={() => onChange(color)}
          >
            {selected ? (
              <span className="item-color-check" aria-hidden="true">
                <Check className="h-4 w-4" />
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
