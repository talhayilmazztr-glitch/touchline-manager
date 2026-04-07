import { createSupabaseServerClient } from "../../../lib/supabase/server";

export async function GET() {
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from("clubs")
    .select("id, name, money, fans, league_position, next_match, weekly_objective")
    .order("id", { ascending: true })
    .limit(1)
    .single();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
}
