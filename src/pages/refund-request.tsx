import Card from "../components/card";
import Text from "../components/text";
import Button from "../components/button";
import { FileIcon } from "@phosphor-icons/react";
import RefundDialog from "../contexts/refund/components/refund-delete-dialog";
import useRefund from "../contexts/refund/hooks/use-refund";
import { useParams } from "react-router";
import DisplayField from "../components/display-field";
import UseReceipt from "../contexts/receipt/hooks/use-receipt";

export default function RefundRequest() {
  const { id } = useParams();
  const { refund, isLoadingRefund } = useRefund(id);
  const { GetReceiptUrl } = UseReceipt();

  console.log(refund);

  async function handleDownload() {
    const receiptId = refund?.receipt?.id;

    console.log(refund);
    console.log(refund?.receipt);

    if (!receiptId) {
      console.log("Receipt não encontrado");
      return;
    }

    const url = await GetReceiptUrl(receiptId);
    console.log(url);
    window.open(url, "_blank");
  }

  return (
    <Card variant="small" className="gap-10">
      <div className="flex w-full flex-col gap-3">
        <Text variant="title-large" className="text-gray-100">
          Solicitação de Reembolso
        </Text>
        <Text variant="paragraph">
          Dados da Despesa para solicitar reembolso
        </Text>
      </div>
      <div className="flex flex-col gap-8">
        <DisplayField label="Nome da solicitação" value={refund?.title} />
        <div className="grid grid-cols-3 gap-4 w-full">
          <DisplayField
            label="categoria"
            value={refund?.category}
            className="col-span-2"
          />
          <DisplayField
            label="valor"
            value={
              refund?.value?.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              }) ?? ""
            }
            className="col-span-1"
          />
        </div>
        <div className="flex flex-col gap-4 w-full">
          <Button
            variant="secondary"
            onClick={handleDownload}
            disabled={!refund?.receipt?.id}
            className="flex items-center justify-center gap-2 w-full"
          >
            <FileIcon size={24} weight="bold" className="text-green-100" />
            Abrir Comprovante
          </Button>
          <RefundDialog
            trigger={<Button type="submit">Excluir</Button>}
          ></RefundDialog>
        </div>
      </div>
    </Card>
  );
}
