import { ArrowDownRight, ArrowUpRight, WalletCards } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { TipoFiltro } from "@/components/TransactionFilter";

const formatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

type TransactionSummaryItem = {
  tipo: "receita" | "despesa";
  valor: number;
};

interface TransactionResumeProps {
  transacoes?: TransactionSummaryItem[];
  filtroAtual?: TipoFiltro;
  saldoTotal?: number;
  totalEntradas?: number;
  totalSaidas?: number;
}

export function TransactionResume({
  transacoes = [],
  filtroAtual = "todos",
  saldoTotal,
  totalEntradas,
  totalSaidas,
}: TransactionResumeProps) {
  const entradasCalculadas = transacoes
    .filter((item) => item.tipo === "receita")
    .reduce((acc, item) => acc + item.valor, 0);

  const saidasCalculadas = transacoes
    .filter((item) => item.tipo === "despesa")
    .reduce((acc, item) => acc + item.valor, 0);

  const saldoCalculado =
    saldoTotal ??
    (totalEntradas ?? entradasCalculadas) - (totalSaidas ?? saidasCalculadas);

  const resumo =
    filtroAtual === "todos"
      ? [
          {
            label: "Saldo disponível",
            value: saldoCalculado,
            icon: WalletCards,
            cardClassName: "",
            iconClassName: "",
            valueClassName: "text-2xl sm:text-3xl",
          },
        ]
      : filtroAtual === "receita"
        ? [
            {
              label: "Quanto entrou",
              value: totalEntradas ?? entradasCalculadas,
              icon: ArrowUpRight,
              cardClassName: "bg-card text-card-foreground",
              iconClassName: "bg-emerald-100 text-emerald-600",
              valueClassName: "text-2xl sm:text-3xl text-emerald-600",
            },
          ]
        : [
            {
              label: "Quanto saiu",
              value: totalSaidas ?? saidasCalculadas,
              icon: ArrowDownRight,
              cardClassName: "bg-card text-card-foreground",
              iconClassName: "bg-red-100 text-red-600",
              valueClassName: "text-2xl sm:text-3xl text-red-600",
            },
          ];

  return (
    <section className="grid gap-4 lg:grid-cols-3">
      {resumo.map((item) => {
        const Icon = item.icon;

        return (
          <Card key={item.label} className={item.cardClassName}>
            <CardContent className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-muted-foreground [.bg-zinc-950_*]:text-zinc-300">
                  {item.label}
                </p>
                <p className={`truncate font-semibold ${item.valueClassName}`}>
                  {formatter.format(item.value)}
                </p>
              </div>

              <div
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${item.iconClassName}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}
