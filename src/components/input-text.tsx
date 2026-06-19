import Text from "./text";
import { type VariantProps, tv } from "tailwind-variants";
import type React from "react";

export const inputTextContainerVariants = tv({
  base: "flex flex-col gap-2 w-full group relative",
});

export const inputTextWrapperVariants = tv({
  base: `
    h-12 border border-solid border-gray-300
    focus-within:border-green-100
    bg-transparent rounded-lg flex w-full items-center
  `,
  variants: {
    disabled: {
      true: "pointer-events-none",
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

export const inputTextVariants = tv({
  base: `
    bg-transparent
    outline-none
    flex-1
    caret-green-100
    w-full
    cursor-text
     p-4
  `,
});

interface InputTextProps
  extends
    VariantProps<typeof inputTextWrapperVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {
  label?: string;
  handling?: boolean;
  error?: React.ReactNode;
}

export default function InputText({
  label,
  disabled,
  className,
  error,
  ...props
}: InputTextProps) {
  return (
    <div className={inputTextContainerVariants({ className })}>
      {label && (
        <Text
          variant="label-small"
          className="group-focus-within:text-green-100 pointer-events-none"
        >
          {label}
        </Text>
      )}
      <div className={inputTextWrapperVariants({ disabled })}>
        <input
          className={inputTextVariants()}
          disabled={disabled as boolean}
          {...props}
        />
      </div>
      {error && (
        <Text variant="label-small" className="text-red">
          {error}
        </Text>
      )}
    </div>
  );
}
