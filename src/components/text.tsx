import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const textVariants = tv({
  base: "font-sans text-black w-full",
  variants: {
    variant: {
      "title-large": "leading-6 text-[1.5rem] font-bold text-green-100",
      "title-medium": "leading-6 text-[1.25rem] font-bold text-gray-100",
      paragraph: "leading-4.5 text-[0.875rem] text-gray-200",
      "paragraph-bold": "leading-4.5 text-[0.875rem] text-gray-100 font-bold",
      label: "leading-4 text-[0.75rem] text-gray-200",
      "label-small": "leading-3.5 text-[0.625rem] text-gray-200 uppercase",
    },
  },
  defaultVariants: {
    variant: "paragraph",
  },
});

interface TextProps extends VariantProps<typeof textVariants> {
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  children?: React.ReactNode;
}

export default function Text({
  as = "span",
  className,
  variant,
  children,
  ...props
}: TextProps) {
  return React.createElement(
    as,
    {
      className: textVariants({ variant, className }),
      ...props,
    },
    children,
  );
}
