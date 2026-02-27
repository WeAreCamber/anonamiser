interface Env {
  DB: D1Database;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    const { results } = await context.env.DB.prepare(
      "SELECT * FROM sidebar_hates ORDER BY created_at DESC"
    ).all();
    
    return Response.json(results);
  } catch (e) {
    return Response.json([
      { item: "Smart Fridges (API)" },
      { item: "Voice Assistants (API)" }
    ]);
  }
}