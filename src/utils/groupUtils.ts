import { Group } from "@/models/group";
import { Tables } from "@/models/supabase/database.types";
import { User } from "@/models/user";

type GroupMember = Tables<"group_members">;
type Profile = Tables<"profiles">;

const INVITATION_LINK_BASE_URL =
  process.env.EXPO_PUBLIC_INVITATION_LINK_BASE_URL!;

export function buildInvitationLink(name: string, token: string): string {
  return `${INVITATION_LINK_BASE_URL}/join-group?name=${encodeURIComponent(name)}&token=${encodeURIComponent(token)}`;
}

export function toGroup(
  row: Tables<"groups">,
  memberRows: GroupMember[],
  profiles: Map<string, Profile>,
): Group {
  const group = new Group();
  group.id = row.id;
  group.name = row.name;
  group.defaultCurrency = row.default_currency;
  group.createdAt = row.created_at;
  group.invitationToken = row.invitation_token;
  const members = memberRows.filter((member) => member.group_id === row.id);
  group.owner = toUser(profiles.get(row.owner_id), row.owner_id);
  group.members = members
    .filter((member) => member.user_id !== row.owner_id)
    .map((member) => toUser(profiles.get(member.user_id), member.user_id));
  return group;
}

function toUser(profile: Profile | undefined, id: string): User {
  const user = new User();
  user.id = id;
  user.name = profile?.name ?? null;
  user.email = profile?.email ?? null;
  user.photo = profile?.photo ?? null;
  return user;
}
