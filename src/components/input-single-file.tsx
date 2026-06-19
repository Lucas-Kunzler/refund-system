import { type VariantProps } from "tailwind-variants";
import Text from "./text";
import { useWatch } from "react-hook-form";
import React from "react";
import {
  inputTextContainerVariants,
  inputTextWrapperVariants,
} from "./input-text";
import ButtonIcon from "./button-icon";
import { CloudArrowUpIcon } from "@phosphor-icons/react";

interface InputSingleFileProps
  extends
    VariantProps<typeof inputTextWrapperVariants>,
    Omit<React.ComponentProps<"input">, "size"> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: any;
  label?: string;
  // allowedExtensions: string[];
  // maxFileSizeInMB: number;
  error?: React.ReactNode;
}

export default function InputSigleFile({
  form,
  className,
  label,
  error,
  ...props
}: InputSingleFileProps) {
  const formValues = useWatch({ control: form.control });
  const name = props.name || "";
  const formFile: File = React.useMemo(
    () => formValues[name]?.[0],
    [formValues, name],
  );

  return (
    <div className={`${inputTextContainerVariants({ className })} group`}>
      {label && (
        <Text
          variant="label-small"
          className="group-focus-within:text-green-100"
        >
          {label}
        </Text>
      )}
      <div
        className={`${inputTextWrapperVariants({ className })} pr-0 group relative select-none`}
      >
        <>
          {!formFile ? (
            <Text className="p-4">Nome do arquivo.pdf</Text>
          ) : (
            <Text className="p-4">{formFile.name}</Text>
          )}
          <input
            type="file"
            className={`absolute inset-0 w-full h-full opacity-0 cursor-pointer`}
            {...props}
          />
          <ButtonIcon>
            <CloudArrowUpIcon size={24} className="text-white" />
          </ButtonIcon>
        </>
      </div>
      {error && (
        <Text variant="label-small" className="text-red">
          {error}
        </Text>
      )}
    </div>
  );
}
