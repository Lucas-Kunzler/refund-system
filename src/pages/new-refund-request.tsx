import Card from "../components/card";
import InputText from "../components/input-text";
import Text from "../components/text";
import Button from "../components/button";
import InputSigleFile from "../components/input-single-file";
import { Controller, useForm } from "react-hook-form";
import {
  refundFormSchema,
  type RefundFormSchema,
} from "../contexts/refund/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import InputSelect from "../components/input-select";
import InputCurrency from "../components/input-currency";
import UseReceipt from "../contexts/receipt/hooks/use-receipt";
import useRefund from "../contexts/refund/hooks/use-refund";

export default function NewRefundRequest() {
  const form = useForm<RefundFormSchema>({
    resolver: zodResolver(refundFormSchema),
  });
  const { errors } = form.formState;
  const fileRegister = form.register("file");
  const ALLOWED_EXTENSIONS = ["png", "jpg", "jpeg", "webp"];

  const [isCreatingRefund, setIsCreatingRefund] = React.useTransition();

  const [receiptId, setReceiptId] = React.useState<string | null>(null);
  const [refundCreated, setRefundCreated] = React.useState(false);

  const { CreateReceipt, DeleteReceipt } = UseReceipt();
  const { CreateRefund } = useRefund();

  async function handleUploadReceipt(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];
    if (!file) {
      console.log("não tem arquivo");
      return;
    }

    if (receiptId) {
      await DeleteReceipt(receiptId);
      setReceiptId(null);
    }

    const MAX_SIZE = 2 * 1024 * 1024;

    if (file.size > MAX_SIZE) {
      form.setError("file", {
        type: "manual",
        message: "O arquivo deve ter no máximo 2MB",
      });
      event.target.value = "";
      return;
    }

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (!extension || !ALLOWED_EXTENSIONS.includes(extension)) {
      form.setError("file", {
        type: "manual",
        message: "Tipo de arquivo inválido",
      });
      event.target.value = "";
      return;
    }

    form.clearErrors("file");

    try {
      setIsCreatingRefund(async () => {
        const receipt = await CreateReceipt(file);

        if (!receipt) return;
        setReceiptId(receipt.id);
        console.log(receipt.id);
      });
    } catch (error) {
      console.error(error);
    }
  }

  function handleSubmit(payload: RefundFormSchema) {
    if (!receiptId) {
      console.log("receipt não criado");
      return;
    }

    setIsCreatingRefund(async () => {
      const refund = await CreateRefund(payload, receiptId);
      if (!refund) return;
      setRefundCreated(true);
    });
  }

  return (
    <Card variant="small" className="gap-10">
      <div className="flex w-full flex-col gap-3">
        <Text variant="title-large" className="text-gray-100">
          Nova Solicitação de Reembolso
        </Text>
        <Text variant="paragraph">
          Dados da Despesa para solicitar reembolso
        </Text>
      </div>
      <form
        onSubmit={form.handleSubmit(handleSubmit, (errors) => {
          console.log(errors);
        })}
        className="flex flex-col gap-6"
      >
        <InputText
          label="nome da solicitação"
          {...form.register("title")}
          error={errors.title?.message}
        ></InputText>
        <div className="grid grid-cols-3 gap-4 w-full">
          <Controller
            control={form.control}
            defaultValue=""
            name="category"
            render={({ field, fieldState }) => (
              <InputSelect
                label="categoria"
                value={field.value}
                onValueChange={field.onChange}
                error={fieldState.error?.message}
                options={[
                  { value: "food", label: "Alimentação" },
                  { value: "hosting", label: "Hospedagem" },
                  { value: "transport", label: "Transporte" },
                  { value: "services", label: "Serviços" },
                  { value: "other", label: "Outros" },
                ]}
                className="col-span-2"
              />
            )}
          />
          <Controller
            control={form.control}
            defaultValue={0}
            name="value"
            render={({ field, fieldState }) => {
              console.log("value:", field.value);
              console.log("error:", fieldState.error);

              return (
                <InputCurrency
                  label="valor"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.value?.message}
                />
              );
            }}
          />
        </div>
        <InputSigleFile
          {...fileRegister}
          name="file"
          onChange={(event) => {
            fileRegister.onChange(event);
            handleUploadReceipt(event);
          }}
          form={form}
          label="comprovante"
          placeholder="Nome do arquivo.pdf"
          // {...form.register("file")}
          // allowedExtensions={ALLOWED_EXTENSIONS}
          // maxFileSizeInMB={2}
          error={form.formState.errors.file?.message}
        />
        <Button type="submit" disabled={isCreatingRefund}>
          {isCreatingRefund ? "Carregando..." : "Enviar"}
        </Button>
      </form>
    </Card>
  );
}
