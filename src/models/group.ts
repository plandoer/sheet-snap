import { DEFAULT_CURRENCY } from "@/constants/currencies";
import { User } from "./user";

export class Group {
  id: string = "";
  name: string = "";
  defaultCurrency: string | null = DEFAULT_CURRENCY;
  owner: User = new User();
  members: User[] = [];
  createdAt: string = "";
  invitationToken: string | null = null;
}
