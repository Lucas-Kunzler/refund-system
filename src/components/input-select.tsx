import * as Select from "@radix-ui/react-select";
import { CaretDownIcon } from "@phosphor-icons/react";
import {
  inputTextContainerVariants,
  inputTextWrapperVariants,
} from "./input-text";
import Text from "./text";

interface Option {
  value: string;
  label: string;
}

interface InputSelectProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  options: Option[];
  error?: React.ReactNode;
  className?: string;
}

export default function InputSelect({
  label,
  placeholder = "Selecione",
  value,
  onValueChange,
  options,
  error,
  className,
}: InputSelectProps) {
  return (
    <div className={inputTextContainerVariants({ className })}>
      {label && <Text variant="label-small">{label}</Text>}

      <Select.Root value={value} onValueChange={onValueChange}>
        <Select.Trigger
          className={inputTextWrapperVariants({
            className: "justify-between cursor-pointer focus:outline-none px-4",
          })}
        >
          <Select.Value placeholder={placeholder} />

          <Select.Icon>
            <CaretDownIcon size={16} />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            className="
              z-50
              bg-white
              border border-gray-300
              rounded-lg
              shadow-lg
              overflow-hidden
              min-w-(--radix-select-trigger-width)
              w-(--radix-select-trigger-width)
            "
            position="popper"
            sideOffset={4}
          >
            <Select.Viewport className="p-1">
              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="
                    w-full
                    relative
                    flex
                    items-center
                    rounded-md
                    px-3
                    py-2
                    cursor-pointer
                    outline-none
                    hover:bg-gray-400
                    focus:bg-gray-400
                    border-2 border-transparent
                    hover:border-green-100
                    focus:border-green-100
                    data-[state=checked]:border-green-100
                    data-[state=checked]:bg-gray-400
                  "
                >
                  <Select.ItemText>{option.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>

      {error && (
        <Text variant="label-small" className="text-red">
          {error}
        </Text>
      )}
    </div>
  );
}
