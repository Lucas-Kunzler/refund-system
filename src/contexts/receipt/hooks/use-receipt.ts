import { api } from "../../../helpers/api";
import type { Receipt } from "../models/receipt";

export default function UseReceipt() {
  async function CreateReceipt(file: File) {
    try {
      const formData = new FormData();
      formData.append("receiptFile", file);
      console.log("CreateReceipt executou");
      const { data } = await api.post<{ receipt: Receipt }>(
        "/receipts",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      console.log(data.receipt);
      return data.receipt;
    } catch (error) {
      console.log("Erro ao criar receipt", error);
      return null;
    }
  }

  async function DeleteReceipt(id: string) {
    console.log("DELETE RECEIPT CHAMADO", id);
    await api.delete(`/receipts/${id}`);
  }

  async function GetReceiptUrl(id: string) {
    const { data } = await api.get<{ url: string }>(`/receipts/download/${id}`);

    return `${import.meta.env.VITE_API_URL}${data.url}`;
  }

  return {
    CreateReceipt,
    DeleteReceipt,
    GetReceiptUrl,
  };
}
