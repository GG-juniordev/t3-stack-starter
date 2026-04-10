import Link from "next/link";
import { Database, Shield, Palette, Zap, Github, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="py-16 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          <span className="text-brand-600 dark:text-brand-400">T3 Stack</span>{" "}
          Starter
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
          A production-ready boilerplate with Next.js App Router, Prisma,
          NextAuth.js and Tailwind CSS. Sign in, store data and ship fast.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="grid w-full gap-6 sm:grid-cols-2">
        <FeatureCard
          icon={<Shield className="h-6 w-6 text-brand-600 dark:text-brand-400" />}
          title="NextAuth.js"
          description="GitHub OAuth with Prisma adapter. Sessions stored in your database. Middleware-protected routes."
        />
        <FeatureCard
          icon={<Database className="h-6 w-6 text-brand-600 dark:text-brand-400" />}
          title="Prisma ORM"
          description="Type-safe database queries with SQLite by default. Easily switch to PostgreSQL or MySQL."
        />
        <FeatureCard
          icon={<Palette className="h-6 w-6 text-brand-600 dark:text-brand-400" />}
          title="Dark / Light Mode"
          description="Fully configured theme provider with next-themes. Toggle with a single click."
        />
        <FeatureCard
          icon={<Zap className="h-6 w-6 text-brand-600 dark:text-brand-400" />}
          title="Tailwind CSS"
          description="Utility-first styling with a custom brand color palette. Ready for rapid UI development."
        />
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-3">{icon}</div>
      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}
