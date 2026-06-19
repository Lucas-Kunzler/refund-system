import z from "zod";
import { receiptSchema } from "../receipt/schema";

export const refundFormSchema = z.object({
  title: z.string().trim().min(1, "Informe o nome da solicitação"),
  category: z.string().trim().min(1, "Selecione uma categoria"),
  value: z.number().min(1, "Informe o valor do reembolso"),
  file: z
    .instanceof(FileList)
    .refine((files) => files.length > 0, "Selecione um comprovante")
    .refine(
      (files) => files.length === 0 || files[0].size <= 2 * 1024 * 1024,
      "O arquivo deve ter no máximo 2MB",
    )
    .refine(
      (files) =>
        files.length === 0 ||
        ["png", "jpg", "jpeg", "webp"].includes(
          files[0].name.split(".").pop()?.toLowerCase() ?? "",
        ),
      "Tipo de arquivo inválido",
    ),
});

export const refundSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  category: z.string(),
  value: z.number(),
  deletedAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  receipt: receiptSchema.nullable(),
});

export type RefundSchema = z.infer<typeof refundSchema>;
export type RefundFormSchema = z.infer<typeof refundFormSchema>;
