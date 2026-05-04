import pool from "@/lib/db";

export async function POST(req) {
  console.log("API HABIT KEHIT"); // 👈 TARUH DI SINI

  try {
    const body = await req.json();
    const { user_id, title } = body;

    const result = await pool.query(
      "INSERT INTO habits (user_id, title) VALUES ($1, $2) RETURNING *",
      [user_id, title]
    );

    return new Response(
      JSON.stringify({
        message: "Habit berhasil dibuat",
        data: result.rows[0],
      }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500 }
    );
  }
}