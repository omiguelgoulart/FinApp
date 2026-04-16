"use client";

import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon, XIcon } from "lucide-react";
import { DateRange } from "react-day-picker";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type TipoFiltro = "todos" | "receita" | "despesa";

interface TransactionFilterProps {
  filtroAtual: TipoFiltro;
  onFiltroChange: (filtro: TipoFiltro) => void;
  periodoSelecionado?: DateRange;
  onPeriodoChange: (periodo?: DateRange) => void;
}

export function TransactionFilter({
  filtroAtual,
  onFiltroChange,
  periodoSelecionado,
  onPeriodoChange,
}: TransactionFilterProps) {
  const labelPeriodo = () => {
    if (!periodoSelecionado?.from) {
      return "Selecione um período";
    }

    if (!periodoSelecionado.to) {
      return format(periodoSelecionado.from, "dd/MM/yyyy", { locale: ptBR });
    }

    return `${format(periodoSelecionado.from, "dd/MM/yyyy", {
      locale: ptBR,
    })} até ${format(periodoSelecionado.to, "dd/MM/yyyy", { locale: ptBR })}`;
  };

  return (
    <div className="flex gap-2 flex-row items-center justify-between">
      <div className="flex items-center gap-1">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <CalendarIcon className="mr-2 h-4 w-4" />
              {labelPeriodo()}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto max-w-[calc(100vw-1rem)] overflow-x-auto p-0"
            align="start"
          >
            <Calendar
              mode="range"
              selected={periodoSelecionado}
              onSelect={onPeriodoChange}
              numberOfMonths={1}
              captionLayout="dropdown"
              locale={ptBR}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => onPeriodoChange(undefined)}
          disabled={!periodoSelecionado?.from}
          aria-label="Limpar filtro de período"
          title="Limpar filtro de período"
        >
          <XIcon className="h-4 w-4" />
        </Button>
      </div>

      <Select value={filtroAtual} onValueChange={onFiltroChange}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="todos">Todas</SelectItem>
          <SelectItem value="receita">Entradas</SelectItem>
          <SelectItem value="despesa">Saídas</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
