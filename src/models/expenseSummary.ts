import { DEFAULT_CURRENCY } from "@/constants/currencies";
import { PersonExpenseSummary } from "./personExpenseSummary";

export class ExpenseSummary {
  totalExpense: number = 0;
  currency: string = DEFAULT_CURRENCY;
  personSummaries: PersonExpenseSummary[] = [];
}
