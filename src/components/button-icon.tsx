import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

const buttonIconVariants = tv({
  base: "inline-flex shrink-0 items-center justify-center cursor-pointer transition rounded-lg",
  variants: {
    variant: {
      primary: "bg-green-100 hover:bg-green-200",
    },
    size: {
      large: "w-12 h-12",
      small: "w-8 h-8",
    },
    disabled: {
      true: "opacity-50 pointer-events-none",
    },
    handling: {
      true: "pointer-events-none",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "large",
    disabled: false,
    handling: false,
  },
});

interface ButtonIconProps
  extends
    VariantProps<typeof buttonIconVariants>,
    Omit<React.ComponentProps<"button">, "size" | "disabled"> {
  handling?: boolean;
}

export default function ButtonIcon({
  variant,
  size,
  disabled,
  className,
  children,
  handling,
  ...props
}: ButtonIconProps) {
  return (
    <button
      className={buttonIconVariants({
        variant,
        size,
        disabled,
        className,
        handling,
      })}
      {...props}
    >
      {children}
    </button>
  );
}
