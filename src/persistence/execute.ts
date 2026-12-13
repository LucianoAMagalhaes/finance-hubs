import { apply, type Command, type IsoDate, type Result, type State } from "@/domain";
import type { Database } from "./database";
import { load, removeTrashRows, save } from "./repository";

/**
 * The database's write port: loads the state, applies the command and saves it,
 * in a single transaction. `save` writes every table, so a failure halfway
 * through leaves the database exactly as it was.
 */
export function executeOnDatabase({ db }: Database, command: Command, today: IsoDate): Result<State> & { currentState?: State } {
  return db.transaction((tx) => {
    const state = load(tx);
    const result = apply(state, command, today);
    if (command.type === "purge") {
      if (!result.ok) return { ...result, currentState: state };
      removeTrashRows(tx, command.items, result.value.highestDeletedId!);
      return result;
    }
    if (result.ok) save(tx, result.value);
    return result;
  }, { behavior: "immediate" });
}
