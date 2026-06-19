/* eslint-disable react-hooks/exhaustive-deps */
import {
  CaretLeftIcon,
  CaretRightIcon,
  FileTextIcon,
  MagnifyingGlassIcon,
  SpinnerIcon,
} from "@phosphor-icons/react";
import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import InputText from "../components/input-text";
import Text from "../components/text";
import RefundList from "../components/refund-list";
import useRefunds from "../contexts/refund/hooks/use-refunds";
import React from "react";
import { debounce } from "../helpers/utils";

export default function PageHome() {
  const { refunds, meta, isLoadingRefunds, filters } = useRefunds();
  const [inputValue, setInputValue] = React.useState("");
  const { setQ, page, setPage } = filters;

  const debouncedSetValue = React.useMemo(
    () =>
      debounce(async (value: string) => {
        await setQ(value);
        console.log(value);
      }, 200),
    [setQ],
  );

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;

    setInputValue(value);
    debouncedSetValue(value);
  }
  return (
    <Card>
      <Text variant="title-large" className="text-gray-100">
        Solicitações
      </Text>
      <div className="flex w-full gap-3 h-18 items-top">
        <InputText
          placeholder="Pesquisar pelo nome"
          value={inputValue}
          onChange={handleInputChange}
        ></InputText>
        <ButtonIcon className="pointer-events-none">
          <MagnifyingGlassIcon size={32} color="white" />
        </ButtonIcon>
      </div>
      {isLoadingRefunds && (
        <div className="w-full flex justify-center items-center gap-3 m-auto">
          <SpinnerIcon size={44} className="text-gray-200">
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
          <Text variant="title-medium" className="text-gray-200 w-fit">
            Carregando
          </Text>
        </div>
      )}

      {!isLoadingRefunds && refunds.length > 0 && (
        <RefundList refunds={refunds} loading={isLoadingRefunds} />
      )}

      {!isLoadingRefunds && refunds.length === 0 && (
        <div className="w-full flex justify-center items-center gap-3 m-auto">
          <FileTextIcon size={44} className="text-gray-200" />
          <Text variant="title-medium" className="text-gray-200 w-fit">
            Nenhum reembolso cadastrado.
          </Text>
        </div>
      )}

      <div className="flex gap-2.5 w-auto h-auto justify-center items-center mt-auto">
        <ButtonIcon
          size="small"
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
        >
          <CaretLeftIcon size={24} color="white" />
        </ButtonIcon>
        <Text variant="paragraph" className="w-fit">
          {page}/{meta?.lastPage || 1}
        </Text>
        <ButtonIcon
          size="small"
          disabled={page >= (meta?.lastPage || 1)}
          onClick={() => setPage(page + 1)}
        >
          <CaretRightIcon size={24} color="white" />
        </ButtonIcon>
      </div>
    </Card>
  );
}
