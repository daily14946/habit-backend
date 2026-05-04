import Link from "next/link";

export default function Dashboard() {
  const habits = [
    { id: 1, title: "Morning Meditation", streak: 5, completed: true },
    { id: 2, title: "Read 20 Pages", streak: 12, completed: false },
    { id: 3, title: "Exercise", streak: 3, completed: true },
    { id: 4, title: "Drink 2L Water", streak: 20, completed: true },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black text-black dark:text-white">
      {/* Sidebar/Nav */}
      <div className="flex flex-1">
        <aside className="w-64 border-r border-zinc-200 dark:border-zinc-800 p-6 hidden md:block bg-white dark:bg-black">
          <div className="flex items-center gap-2 mb-12">
            <div className="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white dark:border-black rounded-sm" />
            </div>
            <span className="text-xl font-bold tracking-tight">HabitFlow</span>
          </div>
          <nav className="space-y-2">
            <NavItem href="/dashboard" active>Dashboard</NavItem>
            <NavItem href="/habits">All Habits</NavItem>
            <NavItem href="/stats">Statistics</NavItem>
            <NavItem href="/settings">Settings</NavItem>
          </nav>
        </aside>

        <main className="flex-grow p-8">
          <header className="flex justify-between items-center mb-12">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Welcome back, Alex</h1>
              <p className="text-zinc-500">You've completed 3/4 habits today. Keep it up!</p>
            </div>
            <button className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
              + New Habit
            </button>
          </header>

          <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {habits.map((habit) => (
              <div 
                key={habit.id} 
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl flex items-center justify-between group transition-all hover:shadow-md"
              >
                <div className="space-y-1">
                  <h3 className="font-bold text-lg">{habit.title}</h3>
                  <p className="text-sm text-zinc-500">{habit.streak} day streak 🔥</p>
                </div>
                <button 
                  className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                    habit.completed 
                      ? 'bg-black border-black text-white dark:bg-white dark:border-white dark:text-black' 
                      : 'border-zinc-200 dark:border-zinc-800 group-hover:border-black dark:group-hover:border-white'
                  }`}
                >
                  {habit.completed && "✓"}
                </button>
              </div>
            ))}
          </section>

          <section className="mt-12">
            <h2 className="text-xl font-bold mb-6">Weekly Activity</h2>
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-2xl h-64 flex items-end gap-2">
              {[...Array(14)].map((_, i) => {
                const height = Math.floor(Math.random() * 80) + 20;
                return (
                  <div 
                    key={i} 
                    className="flex-grow bg-zinc-100 dark:bg-zinc-800 rounded-t-sm relative group"
                    style={{ height: `${height}%` }}
                  >
                    <div className="absolute inset-0 bg-black dark:bg-white opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm" />
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function NavItem({ href, children, active = false }: { href: string, children: React.ReactNode, active?: boolean }) {
  return (
    <Link 
      href={href} 
      className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
        active 
          ? 'bg-zinc-100 dark:bg-zinc-900 text-black dark:text-white' 
          : 'text-zinc-500 hover:text-black dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-950'
      }`}
    >
      {children}
    </Link>
  );
}
