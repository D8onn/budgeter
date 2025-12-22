import { configType } from "@/src/types/budget";
import { createContext } from "react";

export const BudgetContext = createContext({} as configType);
export const BudgetDispatchContext = createContext(
	({ type, payload }: { type: string; payload: any }) => {}
);
