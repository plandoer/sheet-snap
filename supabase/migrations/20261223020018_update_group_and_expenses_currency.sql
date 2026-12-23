create function public.update_group_and_all_expenses_currency(
	p_group_id uuid,
	p_name text,
	p_default_currency text
)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
	if auth.uid() is null or not public.is_group_member(p_group_id) then
		raise exception 'Not authorized to update this expense group'
			using errcode = '42501';
	end if;

	if nullif(btrim(p_name), '') is null then
		raise exception 'Expense group name is required'
			using errcode = '22023';
	end if;

	if nullif(btrim(p_default_currency), '') is null then
		raise exception 'Expense group currency is required'
			using errcode = '22023';
	end if;

	update public.groups
	set name = btrim(p_name),
			default_currency = p_default_currency
	where id = p_group_id;

	if not found then
		raise exception 'Not authorized to update this expense group'
			using errcode = '42501';
	end if;

	update public.expenses
	set currency = p_default_currency
	where group_id = p_group_id;
end;
$$;

revoke all on function public.update_group_and_all_expenses_currency(uuid, text, text)
	from public, anon, authenticated;
grant execute on function public.update_group_and_all_expenses_currency(uuid, text, text)
	to authenticated;
