import Text from "./text";
import { type VariantProps, tv } from "tailwind-variants";
import type React from "react";

const inputNumberContainerVariants = tv({
  base: "flex flex-col h-12",
});

const inputNumberWrapperVariants = tv({
  base: `h-12 border border-solid border-gray-300
    has-[:focus]:border-green-100 bg-transparent
    rounded-lg flex items-center p-4`,
  variants: {
    disabled: {
      true: "pointer-events-none",
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

const inputNumberVariants = tv({
  base: `bg-transparent outline-none flex-1`,
});

interface InputTextProps
  extends
    VariantProps<typeof inputNumberWrapperVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled" | "type"> {
  handling?: boolean;
  error?: React.ReactNode;
}

export default function InputNumber({
  disabled,
  className,
  error,
  ...props
}: InputTextProps) {
  return (
    <div className={inputNumberContainerVariants({ className })}>
      <div className={inputNumberWrapperVariants({ disabled })}>
        <input
          type="number"
          inputMode="decimal"
          placeholder="0,00"
          className={inputNumberVariants()}
          disabled={disabled as boolean}
          {...props}
        />
      </div>
      {error && (
        <Text variant="label-small" className="text-accent-red">
          {error}
        </Text>
      )}
    </div>
  );
}
