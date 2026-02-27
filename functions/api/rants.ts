interface Env {
  DB: D1Database;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    const { results } = await context.env.DB.prepare(
      "SELECT * FROM rants ORDER BY created_at DESC"
    ).all();
    
    return Response.json(results);
  } catch (e) {
    // Fallback for when DB is not actually connected in local dev without wrangler
    return Response.json([
      {
        id: 1,
        title: "Why I Will Never Buy a Toaster with Wi-Fi (API)",
        date: "2023-10-24",
        content: "It is a toaster. It makes bread hot. Why does it need an IP address? (Fetched from Cloudflare Functions)"
      }
    ]);
  }
}