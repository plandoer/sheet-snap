drop trigger prevent_spreadsheet_sheet_selection_group_change
	on public.spreadsheet_sheet_selections;
alter table public.spreadsheet_sheet_selections
	rename to group_spreadsheet_sheet_selections;
alter index public.spreadsheet_sheet_selections_pkey
	rename to group_spreadsheet_sheet_selections_pkey;

create table public.spreadsheet_sheet_selections (
	user_id uuid not null,
	group_id uuid not null,
	spreadsheet_id text not null,
	spreadsheet_name text not null,
	spreadsheet_modified_time text not null,
	sheet_id integer not null,
	sheet_title text not null,
	sheet_index integer not null,
	primary key (user_id, group_id),
	constraint spreadsheet_sheet_selections_group_member_fkey
		foreign key (group_id, user_id)
		references public.group_members (group_id, user_id)
		on delete cascade
);

insert into public.spreadsheet_sheet_selections (
	user_id,
	group_id,
	spreadsheet_id,
	spreadsheet_name,
	spreadsheet_modified_time,
	sheet_id,
	sheet_title,
	sheet_index
)
select
	gm.user_id,
	s.group_id,
	s.spreadsheet_id,
	s.spreadsheet_name,
	s.spreadsheet_modified_time,
	s.sheet_id,
	s.sheet_title,
	s.sheet_index
from public.group_spreadsheet_sheet_selections s
join public.group_members gm on gm.group_id = s.group_id;

drop table public.group_spreadsheet_sheet_selections;

create function public.prevent_spreadsheet_sheet_selection_scope_change()
returns trigger language plpgsql set search_path = public as $$
begin
	if new.user_id is distinct from old.user_id
		or new.group_id is distinct from old.group_id then
		raise exception 'Spreadsheet sheet selection scope cannot be changed' using errcode = '42501';
	end if;
	return new;
end;
$$;

create trigger prevent_spreadsheet_sheet_selection_scope_change
	before update on public.spreadsheet_sheet_selections
	for each row execute function public.prevent_spreadsheet_sheet_selection_scope_change();

alter table public.spreadsheet_sheet_selections enable row level security;

create policy spreadsheet_sheet_selections_owner_read
	on public.spreadsheet_sheet_selections
	for select to authenticated
	using (user_id = (select auth.uid()));
create policy spreadsheet_sheet_selections_owner_insert
	on public.spreadsheet_sheet_selections
	for insert to authenticated
	with check (
		user_id = (select auth.uid())
		and public.is_group_member(group_id)
	);
create policy spreadsheet_sheet_selections_owner_update
	on public.spreadsheet_sheet_selections
	for update to authenticated
	using (user_id = (select auth.uid()))
	with check (
		user_id = (select auth.uid())
		and public.is_group_member(group_id)
	);

grant select, insert, update
	on table public.spreadsheet_sheet_selections to authenticated;
