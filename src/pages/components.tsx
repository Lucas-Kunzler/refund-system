import {
  CaretLeftIcon,
  CaretRightIcon,
  ForkKnifeIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react";
import Button from "../components/button";
import Card from "../components/card";
import Text from "../components/text";
import ButtonIcon from "../components/button-icon";
import InputText from "../components/input-text";

export default function Components() {
  return (
    <div className="flex p-6 gap-3 bg-gray-200 min-h-screen justify-center">
      <Card>
        <Text variant="title-large">Teste Tailwind</Text>
        <Text variant="title-medium">Teste Tailwind</Text>
        <Text variant="paragraph">Teste Tailwind</Text>
        <br />
        <Text variant="paragraph-bold">Teste Tailwind</Text>
        <br />
        <Text variant="label">Teste Tailwind</Text>
        <br />
        <Text variant="label-small">Teste Tailwind</Text>
        <Button variant="primary" className="w-88 h-12">
          solicitacao de reembolso
        </Button>
        <Button variant="secondary" className="w-88 h-12">
          nova solicitacao
        </Button>
        <ForkKnifeIcon size={32} weight="fill" />
        <ButtonIcon>
          <MagnifyingGlassIcon size={24} color="#fff" />
        </ButtonIcon>
        <div className="flex gap-2">
          <ButtonIcon size="small">
            <CaretLeftIcon size={24} color="#fff" />
          </ButtonIcon>
          <ButtonIcon size="small">
            <CaretRightIcon size={24} color="#fff" />
          </ButtonIcon>
        </div>
        <div className="grid grid-cols-[2fr_1fr] gap-4">
          <InputText placeholder="Pesquisar pelo nome" label="título" />
          <InputText placeholder="0,00" label="valor" />
        </div>
      </Card>
    </div>
  );
}
