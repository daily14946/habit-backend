import pool from "../../../../lib/db";

export async function GET() {
  return new Response("API is running");
}

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    const result = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [name, email, password]
    );

    return new Response(JSON.stringify({
      message: "User created",
      data: result.rows[0]
    }));

  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed" }), { status: 500 });
  }
}