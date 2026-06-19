import React from "react";
import Button from "../../../components/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "../../../components/dialog";
import Text from "../../../components/text";
import { useParams } from "react-router";
import useRefund from "../../../contexts/refund/hooks/use-refund";
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface RefundDialog {
  trigger: React.ReactNode;
}

export default function RefundDialog({ trigger }: RefundDialog) {
  const [modalOpen, setModalOpen] = React.useState(false);

  const { id } = useParams();
  const { refund, deleteRefund } = useRefund(id);
  const [isDeletingRefund, setIsDeletingRefund] = React.useTransition();

  function handleDeleteRefund() {
    setIsDeletingRefund(async () => {
      await deleteRefund(refund!.id);
    });
  }

  return (
    <Dialog open={modalOpen} onOpenChange={setModalOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <VisuallyHidden>
          <DialogTitle>Excluir reembolso</DialogTitle>
          <DialogDescription>
            Esta ação removerá permanentemente o reembolso.
          </DialogDescription>
        </VisuallyHidden>
        <Text variant="title-large" className="text-gray-100">
          Excluir Solicitação
        </Text>
        <Text>
          Tem certeza que deseja excluir essa solicitação? Essa ação é
          irreversível.
        </Text>
        <form className="flex justify-end gap-4">
          <DialogClose asChild>
            <Button variant="secondary" disabled={false}>
              Cancelar
            </Button>
          </DialogClose>
          <Button
            type="submit"
            onClick={handleDeleteRefund}
            disabled={isDeletingRefund}
          >
            {isDeletingRefund ? "Confirmando..." : "Confirmar"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
