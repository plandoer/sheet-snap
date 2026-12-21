import { User } from "./user";

export const DEFAULT_CURRENCY = "THB";

export class Group {
  id: string = "";
  name: string = "";
  defaultCurrency: string | null = DEFAULT_CURRENCY;
  owner: User = new User();
  members: User[] = [];
  createdAt: string = "";
  invitationToken: string | null = null;
}
