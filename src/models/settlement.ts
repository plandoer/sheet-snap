import { DEFAULT_CURRENCY } from "@/constants/currencies";

export class Settlement {
  id: string = "";
  from: string = "";
  to: string = "";
  amount: number = 0;
  currency: string = DEFAULT_CURRENCY;
}
