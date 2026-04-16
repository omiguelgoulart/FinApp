import { ReactNode } from "react";

import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

export interface Transacao {
  id: string;
  icon: ReactNode;
  data: string;
  descricao: string;
  valor: number;
  categoria: string;
  tipo: "receita" | "despesa";
}

interface PropsListaTransacoes {
  transacoes: Transacao[];
}

export function TransactionList({ transacoes }: PropsListaTransacoes) {
  function formatarValor(valor: number, tipo: "receita" | "despesa") {
    const valorFormatado = valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
    const cor = tipo === "receita" ? "text-green-500" : "text-red-500";
    const sinal = tipo === "receita" ? "+" : "-";
    return { valor: `${sinal}${valorFormatado}`, cor };
  }

  function renderizarIcone(icon: ReactNode, tipo: "receita" | "despesa") {
    const cor =
      tipo === "receita"
        ? "bg-green-50 text-green-600"
        : "bg-red-50 text-red-600";

    return (
      <span
        className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl text-base ${cor}`}
      >
        {icon}
      </span>
    );
  }

  const formatarData = (data: string) => {
    const date = new Date(data);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
    });
  };

  const transacoesOrdenadas = [...transacoes].sort(
    (a, b) => new Date(b.data).getTime() - new Date(a.data).getTime(),
  );

  return (
    <Table>
      <TableBody>
        {transacoesOrdenadas.map((transacao) => {
          const { valor, cor } = formatarValor(transacao.valor, transacao.tipo);

          return (
            <TableRow key={transacao.id} className="hover:bg-muted/40">
              <TableCell className="w-14 align-middle">
                {renderizarIcone(transacao.icon, transacao.tipo)}
              </TableCell>
              <TableCell className="whitespace-normal py-3 align-middle">
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-semibold leading-none sm:text-base">
                    {transacao.descricao}
                  </p>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    {transacao.categoria} • {formatarData(transacao.data)}
                  </p>
                </div>
              </TableCell>
              <TableCell
                className={`py-3 text-right align-middle text-sm font-semibold sm:text-base ${cor}`}
              >
                {valor}
              </TableCell>
            </TableRow>
          );
        })}

        {transacoesOrdenadas.length === 0 && (
          <TableRow>
            <TableCell
              colSpan={3}
              className="py-8 text-center text-muted-foreground"
            >
              Nenhuma transacao encontrada para esse filtro.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
