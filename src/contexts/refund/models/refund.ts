import type { Receipt } from "../../receipt/models/receipt";

export type RefundCategory =
  | "food"
  | "hosting"
  | "transport"
  | "services"
  | "other";

export interface Refund {
  id: string;
  title: string;
  category: RefundCategory;
  value: number;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  receipt: Receipt;
}
