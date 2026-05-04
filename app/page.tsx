import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black text-black dark:text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white dark:border-black rounded-sm" />
          </div>
          <span className="text-xl font-bold tracking-tight">HabitFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link href="#features" className="hover:text-black dark:hover:text-white transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-black dark:hover:text-white transition-colors">Pricing</Link>
          <Link href="/login" className="hover:text-black dark:hover:text-white transition-colors">Log in</Link>
          <Link 
            href="/register" 
            className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="px-8 pt-20 pb-32 max-w-7xl mx-auto w-full text-center md:text-left flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1]">
              Master your routines, <br />
              <span className="text-zinc-400">master your life.</span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-lg leading-relaxed">
              Build lasting habits with precision. Track progress, visualize streaks, and transform your daily life with the world's most intuitive habit tracker.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                href="/register" 
                className="bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition-all text-center"
              >
                Start Tracking Free
              </Link>
              <Link 
                href="#demo" 
                className="border border-zinc-200 dark:border-zinc-800 px-8 py-4 rounded-full text-lg font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all text-center"
              >
                Watch Demo
              </Link>
            </div>
          </div>
          <div className="flex-1 w-full max-w-2xl">
            <div className="relative aspect-[4/3] bg-zinc-100 dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden">
              {/* Mockup UI */}
              <div className="absolute inset-0 p-6 flex flex-col gap-4">
                <div className="h-8 w-1/3 bg-zinc-200 dark:bg-zinc-800 rounded-md animate-pulse" />
                <div className="grid grid-cols-7 gap-2">
                  {[...Array(28)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`aspect-square rounded-sm ${
                        Math.random() > 0.4 
                          ? 'bg-black dark:bg-white opacity-20' 
                          : 'bg-black dark:bg-white'
                      }`} 
                    />
                  ))}
                </div>
                <div className="flex-grow bg-white dark:bg-black rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full border-2 border-zinc-200 dark:border-zinc-800" />
                      <div className="h-4 flex-grow bg-zinc-100 dark:bg-zinc-900 rounded-md" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-zinc-50 dark:bg-zinc-950 py-32 px-8">
          <div className="max-w-7xl mx-auto w-full">
            <h2 className="text-3xl font-bold tracking-tight mb-16 text-center">Built for consistency</h2>
            <div className="grid md:grid-cols-3 gap-12">
              <FeatureCard 
                title="Atomic Tracking" 
                description="Break down complex goals into small, manageable daily actions."
                icon="🎯"
              />
              <FeatureCard 
                title="Visual Streaks" 
                description="See your progress with beautiful heatmaps and consistency charts."
                icon="📈"
              />
              <FeatureCard 
                title="Smart Reminders" 
                description="Get notified exactly when you need it to keep your momentum alive."
                icon="🔔"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 px-8 py-12">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-black dark:bg-white rounded flex items-center justify-center text-[10px] text-white dark:text-black font-bold">H</div>
            <span className="font-bold">HabitFlow</span>
          </div>
          <p className="text-sm text-zinc-500">© 2026 HabitFlow Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-black dark:hover:text-white transition-colors">GitHub</Link>
            <Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ title, description, icon }: { title: string, description: string, icon: string }) {
  return (
    <div className="space-y-4 p-8 bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-shadow">
      <div className="text-4xl">{icon}</div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
