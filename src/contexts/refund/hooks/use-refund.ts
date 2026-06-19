import { api, fetcher } from "../../../helpers/api";
import type { Refund } from "../models/refund";
import { useNavigate } from "react-router";
import type { RefundFormSchema } from "../schema";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface RefundResponse {
  refund: Refund;
}

export default function useRefund(id?: string) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery<RefundResponse>({
    queryKey: ["refund", id],
    queryFn: () => fetcher(`/refunds/${id}`),
    enabled: !!id,
  });

  async function CreateRefund(payload: RefundFormSchema, receiptId: string) {
    try {
      console.log(payload.value);
      const { data } = await api.post<{ refund: Refund }>(`/refunds/`, {
        title: payload.title,
        category: payload.category,
        value: payload.value,
        receipt: receiptId,
      });

      await queryClient.invalidateQueries({
        queryKey: ["refunds"],
      });

      navigate("/successfullrequest");
      console.log(data.refund);
      return data.refund;
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteRefund(id: string) {
    try {
      const { data } = await api.delete<{ message: string }>(`/refunds/${id}`);

      await queryClient.invalidateQueries({
        queryKey: ["refunds"],
      });

      navigate("/");
      toast.success(data.message);
    } catch (error) {
      toast.error("Erro ao excluir reembolso");
      throw error;
    }
  }

  return {
    refund: data?.refund,
    isLoadingRefund: isLoading,
    CreateRefund,
    deleteRefund,
  };
}
