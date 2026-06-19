import { CheckCircleIcon } from "@phosphor-icons/react";
import Card from "../components/card";
import Text from "../components/text";
import Button from "../components/button";
import { Link } from "react-router";

export default function SuccessfullRequest() {
  return (
    <Card variant="small" className="gap-10">
      <div className="flex flex-col gap-6 items-center">
        <Text variant="title-large" className="text-center">
          Solicitação enviada!
        </Text>
        <CheckCircleIcon size={110} className="text-green-100" />
        <Text className="text-center">
          Agora é apenas aguardar! Sua solicitação será analisada e, em breve, o
          setor financeiro irá entrar em contato com você.
        </Text>
      </div>
      <Link to="/newrequest">
        <Button className="w-full">Nova Solicitação</Button>
      </Link>
    </Card>
  );
}
