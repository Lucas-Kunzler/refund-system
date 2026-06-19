import { useQuery } from "@tanstack/react-query";
import type { Refund } from "../models/refund";
import { fetcher } from "../../../helpers/api";
import {
  createSerializer,
  parseAsInteger,
  parseAsString,
  useQueryState,
} from "nuqs";

const toSearchParams = createSerializer({
  page: parseAsInteger,
  q: parseAsString,
});

interface Pagination {
  total: number;
  perPage: number;
  currentPage: number;
  lastPage: number;
  firstPage: number;
  firstPageUrl: string;
  lastPageUrl: string;
  nextPageUrl: string | null;
  previousPageUrl: string | null;
}

interface RefundsListResponse {
  refunds: {
    meta: Pagination;
    data: Refund[];
  };
}

export default function useRefunds() {
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [refundId, setRefundId] = useQueryState("refundId");
  const [q, setQ] = useQueryState("q");

  const { data, isLoading } = useQuery<RefundsListResponse>({
    queryKey: ["refunds", page, q],
    queryFn: () => fetcher(`/refunds${toSearchParams({ page, q })}`),
  });

  return {
    refunds: data?.refunds.data || [],
    meta: data?.refunds.meta,
    isLoadingRefunds: isLoading,
    filters: {
      refundId,
      setRefundId,
      q,
      setQ,
      page,
      setPage,
    },
  };
}
