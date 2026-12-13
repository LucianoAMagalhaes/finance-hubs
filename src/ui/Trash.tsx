"use client";

import { useState } from "react";
import { formatReais, type IsoDate, type TrashItem } from "@/domain";
import { Amount, Refusal } from "./parts";
import { Sheet } from "./Sheet";
import { useAction } from "./useAction";

type Props = {
  items: TrashItem[];
  /** Returns the error, or null if it restored. */
  restore: (item: TrashItem) => Promise<string | null>;
  purge: (items: TrashItem[]) => Promise<string | null>;
  close: () => void;
};

const keyOf = (item: TrashItem) => `${item.record}-${item.id}-${item.deletedAt}`;

export function Trash({ items, restore, purge, close }: Props) {
  const { run, running, refusal } = useAction();
  const [selected, setSelected] = useState(new Set<string>());
  const selection = items.filter((item) => selected.has(keyOf(item)));
  const allSelected = items.length > 0 && selection.length === items.length;

  function toggle(item: TrashItem) {
    const next = new Set(selected);
    if (next.has(keyOf(item))) next.delete(keyOf(item));
    else next.add(keyOf(item));
    setSelected(next);
  }

  function confirmDeletion(batch: TrashItem[]) {
    const target = batch.length === 1 ? `“${batch[0]!.description}”` : `os ${batch.length} itens selecionados`;
    const lines = [`Excluir definitivamente ${target}?`];
    if (batch.some((item) => item.cascade === "prepayments")) {
      lines.push("As antecipações das compras selecionadas, inclusive as já desfeitas, também serão excluídas.");
    }
    if (batch.some((item) => item.cascade === "periods")) {
      lines.push("Todas as vigências dos lançamentos recorrentes selecionados também serão excluídas.");
    }
    lines.push("Esta ação não pode ser desfeita.");
    if (window.confirm(lines.join("\n\n"))) {
      void run(async () => {
        const error = await purge(batch);
        setSelected(new Set());
        return error;
      });
    }
  }

  return (
    <Sheet labelledBy="trash-title" className="trash" close={close} closingDisabled={running}>
      <header>
        <h2 id="trash-title">Lixeira</h2>
        <p className="hint">O que foi apagado não gera receita nem gasto. Restaurar devolve o registro intacto, no mês dele.</p>
      </header>
      <div className="content">
        {items.length === 0 && <p className="empty-trash">Nada na lixeira.</p>}
        {items.length > 0 && (
          <>
            <div className="trash-toolbar">
              <label><input type="checkbox" checked={allSelected} disabled={running}
                onChange={() => setSelected(new Set(allSelected ? [] : items.map(keyOf)))} /> Selecionar todos</label>
              <button type="button" className="btn" disabled={running || !selection.length}
                onClick={() => confirmDeletion(selection)}>Excluir selecionados ({selection.length})</button>
            </div>
            <ul className="trash-items">
              {items.map((item) => (
                <li key={`${item.record}-${item.id}`}>
                  <input type="checkbox" aria-label={`Selecionar ${item.description}`}
                    checked={selected.has(keyOf(item))} disabled={running} onChange={() => toggle(item)} />
                  <div className="trash-text">
                    <span className="trash-description">{item.description}</span>
                    <span className="hint">
                      {item.where.map((segment) => (
                        <span key={segment} className="segment">
                          {segment}
                        </span>
                      ))}
                      <span className="segment">apagado em {shortDate(item.deletedAt)}</span>
                    </span>
                  </div>
                  <span className="num">
                    {/* An income is money coming in: it shows as a gain, not as an expense that could be a refund. */}
                    {item.record === "income" ? (
                      <span className="val income">+ {formatReais(item.amount)}</span>
                    ) : (
                      <Amount cents={item.amount} />
                    )}
                  </span>
                  <div className="trash-actions">
                    <button type="button" className="btn" disabled={running} onClick={() => run(() => restore(item))}>
                      Restaurar
                    </button>
                    <button type="button" className="btn delete" disabled={running} onClick={() => confirmDeletion([item])}>
                      Excluir definitivamente
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
        <Refusal refusal={refusal} />
      </div>
      <footer>
        <button type="button" className="btn" disabled={running} onClick={close}>
          Fechar
        </button>
      </footer>
    </Sheet>
  );
}

const shortDate = (date: IsoDate) => `${date.slice(8)}/${date.slice(5, 7)}/${date.slice(0, 4)}`;
