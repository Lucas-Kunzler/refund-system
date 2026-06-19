import Text from "./text";
import type { Refund, RefundCategory } from "../contexts/refund/models/refund";
import {
  BuildingsIcon,
  CarIcon,
  DotsThreeIcon,
  ForkKnifeIcon,
  WrenchIcon,
  type Icon,
} from "@phosphor-icons/react";
import { Link } from "react-router";

const categoryIcons: Record<RefundCategory, Icon> = {
  food: ForkKnifeIcon,
  hosting: BuildingsIcon,
  transport: CarIcon,
  services: WrenchIcon,
  other: DotsThreeIcon,
};

interface RefundsListProps {
  refunds: Refund[];
  loading?: boolean;
}

export default function RefundList({ refunds, loading }: RefundsListProps) {
  return (
    <>
      {refunds.map((refund) => {
        const Icon = categoryIcons[refund.category];

        return (
          <Link
            to={`/refunds/${refund.id}`}
            className="flex flex-col gap-4"
            key={refund.id}
          >
            {!loading && refunds?.length > 0 && (
              <div className="flex gap-3">
                <Icon
                  size={34}
                  weight="fill"
                  className="text-green-100 p-2 shrink-0"
                />

                <div className="flex w-full justify-between items-center">
                  <div className="flex flex-col">
                    <Text variant="paragraph-bold">{refund.title}</Text>

                    <Text variant="label">{refund.category}</Text>
                  </div>

                  <div className="flex gap-1 items-center">
                    <Text variant="label" className="leading-none">
                      R$
                    </Text>
                    <Text
                      variant="paragraph-bold"
                      className="font-semibold leading-none"
                    >
                      {refund.value.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </Text>
                  </div>
                </div>
              </div>
            )}
          </Link>
        );
      })}
    </>
  );
}
