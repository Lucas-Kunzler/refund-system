import React from "react";
import Text from "./text";
import { tv, type VariantProps } from "tailwind-variants";
import { SpinnerIcon } from "@phosphor-icons/react";

const buttonVariants = tv({
  base: "flex items-center justify-center cursor-pointer transition rounded-lg group py-4 px-5 h-12",
  variants: {
    variant: {
      primary: "bg-green-100 text-white text-bold hover:bg-green-200",
      secondary:
        "bg-transparent text-semibold hover:text-green-100 hover:bg-white",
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
    disabled: false,
    handling: false,
  },
});

const buttonTextVariants = tv({
  variants: {
    variant: {
      primary: "text-white font-bold",
      secondary: "text-green-100 font-semibold",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

interface ButtonProps
  extends
    Omit<React.ComponentProps<"button">, "size" | "disabled">,
    VariantProps<typeof buttonVariants> {
  handling?: boolean;
}

export default function Button({
  children,
  handling,
  variant,
  className,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, disabled, handling, className })}
      disabled={disabled as boolean}
      {...props}
    >
      {!handling ? (
        <Text
          className={buttonTextVariants({
            variant,
            className: "inline-flex items-center justify-center gap-1 mx-auto",
          })}
        >
          {children}
        </Text>
      ) : (
        <SpinnerIcon size={20} weight="regular" color="white">
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            dur="5s"
            from="0 0 0"
            to="360 0 0"
            repeatCount="indefinite"
          ></animateTransform>
        </SpinnerIcon>
      )}
    </button>
  );
}
