import Text from "./text";
import {
  inputTextContainerVariants,
  inputTextWrapperVariants,
  inputTextVariants,
} from "./input-text";

interface DisplayFieldProps {
  label?: string;
  value: React.ReactNode;
  className?: string;
}

export default function DisplayField({
  label,
  value,
  className,
}: DisplayFieldProps) {
  return (
    <div
      className={inputTextContainerVariants({
        className,
      })}
    >
      {label && <Text variant="label-small">{label}</Text>}

      <div className={inputTextWrapperVariants()}>
        <div className={inputTextVariants()}>{value}</div>
      </div>
    </div>
  );
}
