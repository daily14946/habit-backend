"use client";

import { useState } from "react";

export default function TestApiPage() {
  const [userResponse, setUserResponse] = useState<any>(null);
  const [habitResponse, setHabitResponse] = useState<any>(null);
  const [loading, setLoading] = useState({ user: false, habit: false });

  const testRegisterUser = async () => {
    setLoading({ ...loading, user: true });
    try {
      const res = await fetch("/api/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Test User",
          email: `test-${Math.floor(Math.random() * 1000)}@example.com`,
          password: "password123",
        }),
      });
      const data = await res.json();
      setUserResponse(data);
    } catch (err: any) {
      setUserResponse({ error: err.message });
    } finally {
      setLoading((prev) => ({ ...prev, user: false }));
    }
  };

  const testCreateHabit = async () => {
    if (!userResponse?.data?.id) {
      alert("Please register a user first to get a user_id!");
      return;
    }

    setLoading({ ...loading, habit: true });
    try {
      const res = await fetch("/api/habit/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userResponse.data.id,
          title: "Drink Water",
        }),
      });
      const data = await res.json();
      setHabitResponse(data);
    } catch (err: any) {
      setHabitResponse({ error: err.message });
    } finally {
      setLoading((prev) => ({ ...prev, habit: false }));
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12 bg-white dark:bg-black min-h-screen text-black dark:text-white font-mono">
      <h1 className="text-3xl font-bold border-b pb-4">🛠️ API Integration Test</h1>

      {/* Test 1: User Registration */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">1. Test User Registration</h2>
        <p className="text-zinc-500 text-sm">Endpoint: <code>POST /api/user/register</code></p>
        <button
          onClick={testRegisterUser}
          disabled={loading.user}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading.user ? "Registering..." : "Run Register Test"}
        </button>
        {userResponse && (
          <pre className="p-4 bg-zinc-100 dark:bg-zinc-900 rounded overflow-auto text-xs border border-zinc-200 dark:border-zinc-800">
            {JSON.stringify(userResponse, null, 2)}
          </pre>
        )}
      </section>

      {/* Test 2: Create Habit */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">2. Test Create Habit</h2>
        <p className="text-zinc-500 text-sm">Endpoint: <code>POST /api/api/habit/create</code></p>
        <button
          onClick={testCreateHabit}
          disabled={loading.habit || !userResponse?.data?.id}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading.habit ? "Creating..." : "Run Create Habit Test"}
        </button>
        {!userResponse?.data?.id && (
          <p className="text-amber-500 text-xs italic">⚠️ Need a valid user_id from Step 1</p>
        )}
        {habitResponse && (
          <pre className="p-4 bg-zinc-100 dark:bg-zinc-900 rounded overflow-auto text-xs border border-zinc-200 dark:border-zinc-800">
            {JSON.stringify(habitResponse, null, 2)}
          </pre>
        )}
      </section>

      <div className="pt-8 border-t text-zinc-400 text-xs">
        Note: Make sure your database tables (<code>users</code> and <code>habits</code>) exist in your Neon DB.
      </div>
    </div>
  );
}
