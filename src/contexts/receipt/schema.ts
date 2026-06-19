import { z } from "zod";

export const receiptSchema = z.object({
  id: z.uuid(),
  originalFilename: z.string(),
  filename: z.string(),
  path: z.string(),
  extname: z.string(),
  refundId: z.uuid().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type ReceiptSchema = z.infer<typeof receiptSchema>;
