"use client";

import { format } from "date-fns";
import { useMemo, useState } from "react";
import { DateRange } from "react-day-picker";

import { TipoFiltro, TransactionFilter } from "@/components/TransactionFilter";
import { TransactionResume } from "@/components/TransactionResume";
import { Transacao, TransactionList } from "@/components/TrasnsactionList";
import { DollarSign, Utensils, Fuel } from "lucide-react";

const transacaoMock: Transacao[] = [
  {
    id: "1",
    icon: <DollarSign className="w-4 h-4" />,
    data: "2024-06-01",
    descricao: "Salário",
    valor: 5000,
    categoria: "Salário",
    tipo: "receita",
  },
  {
    id: "2",
    icon: <Utensils className="w-4 h-4" />,
    data: "2024-06-02",
    descricao: "Almoço",
    valor: 30,
    categoria: "Alimentação",
    tipo: "despesa",
  },
  {
    id: "3",
    icon: <Fuel className="w-4 h-4" />,
    data: "2024-06-03",
    descricao: "Combustível",
    valor: 150,
    categoria: "Transporte",
    tipo: "despesa",
  },
];

export default function TransacaoPage() {
  const [filtro, setFiltro] = useState<TipoFiltro>("todos");
  const [periodoSelecionado, setPeriodoSelecionado] = useState<
    DateRange | undefined
  >();

  const transacoesFiltradas = useMemo(() => {
    const dataInicio = periodoSelecionado?.from
      ? format(periodoSelecionado.from, "yyyy-MM-dd")
      : undefined;
    const dataFim = periodoSelecionado?.to
      ? format(periodoSelecionado.to, "yyyy-MM-dd")
      : undefined;

    return transacaoMock.filter((transacao) => {
      const tipoCorresponde = filtro === "todos" || transacao.tipo === filtro;
      const dataCorresponde = !dataInicio
        ? true
        : !dataFim
          ? transacao.data === dataInicio
          : transacao.data >= dataInicio && transacao.data <= dataFim;

      return tipoCorresponde && dataCorresponde;
    });
  }, [filtro, periodoSelecionado]);

  const totalEntrou = useMemo(
    () =>
      transacaoMock
        .filter((transacao) => transacao.tipo === "receita")
        .reduce((acc, transacao) => acc + transacao.valor, 0),
    [],
  );

  const totalSaiu = useMemo(
    () =>
      transacaoMock
        .filter((transacao) => transacao.tipo === "despesa")
        .reduce((acc, transacao) => acc + transacao.valor, 0),
    [],
  );

  return (
    <div className="space-y-6 p-6 ">
      <TransactionResume
        filtroAtual={filtro}
        saldoTotal={totalEntrou - totalSaiu}
        totalEntradas={totalEntrou}
        totalSaidas={totalSaiu}
      />

      <TransactionFilter
        filtroAtual={filtro}
        onFiltroChange={setFiltro}
        periodoSelecionado={periodoSelecionado}
        onPeriodoChange={setPeriodoSelecionado}
      />

      <TransactionList transacoes={transacoesFiltradas} />
    </div>
  );
}
