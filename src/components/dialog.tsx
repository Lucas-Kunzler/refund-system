import * as DialogPrimitive from "@radix-ui/react-dialog";
import type React from "react";
import Card from "./card";
import cn from "classnames";
import Text from "./text";
import Button from "./button";

export const Dialog = DialogPrimitive.Root;

export const DialogTrigger = DialogPrimitive.Trigger;

export const DialogClose = DialogPrimitive.Close;

export function DialogContent({
  className,
  ref,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay></DialogOverlay>
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          `
            fixed left-[50%] top-[50%] w-full max-w-[32rem] z-[60] translate-x-[-50%] translate-y-[-50%]
            data-[state=open]:animate-in
            data-[state=close]:animate-out
            data-[state=open]:fade-in-0 data-[state=open]:fade-out-0
            data-[state=open]:slide-in-from-bottom-[48%]
            data-[state=closed]:slide-out-to-bottom-[48%]
        `,
          className,
        )}
        {...props}
      >
        <Card variant="small">{children}</Card>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      {...props}
      className={cn(
        `fixed inset-0 z-50 bg-gray-100/60
        data-[state=open]:animate-in
        data-[state=close]:animate-out
        data-[state=open]:fade-in-0
        data-[state=close]:fade-out-0`,
        className,
      )}
      {...props}
    />
  );
}

export function DialogHeader({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <>
      <header
        className={cn(`flex items-center justify-between`, className)}
        {...props}
      >
        <DialogPrimitive.Title>
          <Text variant="title-large" className="flex-1">
            {children}
          </Text>
        </DialogPrimitive.Title>
        <DialogClose asChild>
          <Button variant="secondary">Cancelar</Button>
        </DialogClose>
      </header>
    </>
  );
}

export function DialogBody({
  children,
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props}>{children}</div>;
}
