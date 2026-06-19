import { type VariantProps, tv } from "tailwind-variants";
import React from "react";

const cardVariants = tv({
  base: `
		rounded-2xl transition bg-gray-500 gap-6 p-10 flex flex-col align-items-center justify-start mx-auto h-min shadow-lg
	`,
  variants: {
    variant: {
      large: "max-w-270.5 min-h-224.5",
      small: "max-w-128",
    },
  },
  defaultVariants: {
    variant: "large",
  },
});

interface CardProps
  extends VariantProps<typeof cardVariants>, React.ComponentProps<"div"> {
  as?: keyof React.JSX.IntrinsicElements;
}

export default function Card({
  as = "div",
  variant,
  children,
  className,
  ...props
}: CardProps) {
  return React.createElement(
    as,
    {
      className: cardVariants({ variant, className }),
      ...props,
    },
    children,
  );
}
