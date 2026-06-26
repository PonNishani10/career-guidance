"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import { courses as localCourses } from "../data/courses";

type Course = {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon?: string;
};

export default function HomePage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchcourses();
  }, []);

  async function fetchcourses() {
    try {
      const { data, error } = await supabase
        .from("courses")
        .select("*");

      console.log("DATA:", data);
      console.log("error:", error);
      if (error) {
        console.error("Supabase Error:", error);
      } else if (data && data.length > 0) {
        setCourses(data);
      }
    } catch (e) {
      console.error("Failed to fetch courses:", e);
    } finally {
      setLoading(false);
    }
  }

  // Fallback to local courses if supabase returns nothing
  const displayedCourses: Course[] = courses.length > 0
    ? courses
    : localCourses.map((c, index) => ({
      id: index,
      name: c.name,
      slug: c.slug,
      description: c.description || "Explore admission details, career options, and official pathways.",
      image: c.image || "",
      icon: "icon" in c ? c.icon : undefined
    }));

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 selection:bg-indigo-500 selection:text-white">
      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-100 dark:border-zinc-900 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20">
              🎓
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
              PathWay
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-zinc-300">
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</a>
            <a href="#courses" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Courses</a>
            <Link href="/ai" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">AI Advisor</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/ai"
              className="hidden sm:inline-flex items-center justify-center px-4.5 py-2 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-sm shadow-indigo-500/10 hover:shadow-indigo-500/25 animate-fade-in"
            >
              Try AI Counseling
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-32">
        {/* Floating Blurred Aura Blobs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-violet-500/5 to-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute top-12 left-10 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl animate-blob pointer-events-none -z-10"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-blob animation-delay-2000 pointer-events-none -z-10"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400/10 rounded-full blur-3xl animate-blob animation-delay-4000 pointer-events-none -z-10"></div>

        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Dynamic Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-100/80 dark:border-indigo-900/30 mb-8 shadow-xs">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Future-Proof Your Decisions
          </div>

          {/* Main Heading */}
          <h1 className="text-xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight max-w-4xl mx-auto">
            Career Guidance <br />
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
              After 12th
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-4 text-lg sm:text-xl text-slate-200 dark:text-zinc-200 max-w-2xl mx-auto leading-relaxed">
            Navigate the critical transition of your academic journey. Explore career options, compare admission criteria, and consult our smart AI advisor to match your passion.
          </p>

          {/* Call to Actions */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/ai"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 hover:-translate-y-0.5 transition-all duration-200 group gap-2"
            >
              Talk to AI Advisor
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <a
              href="#courses"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800/80 hover:-translate-y-0.5 transition-all duration-200"
            >
              Explore Streams
            </a>
          </div>

          {/* Stats / Highlights */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl bg-white/60 dark:bg-zinc-900/60 border border-slate-100 dark:border-zinc-800/50 backdrop-blur-md shadow-xs hover:border-slate-200 dark:hover:border-zinc-700 transition-all">
              <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">9+</div>
              <div className="text-sm text-slate-500 dark:text-zinc-400 mt-1 font-medium">Core Streams</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/60 dark:bg-zinc-900/60 border border-slate-100 dark:border-zinc-800/50 backdrop-blur-md shadow-xs hover:border-slate-200 dark:hover:border-zinc-700 transition-all">
              <div className="text-3xl font-extrabold text-violet-600 dark:text-violet-400">AI</div>
              <div className="text-sm text-slate-500 dark:text-zinc-400 mt-1 font-medium">Guided Counseling</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/60 dark:bg-zinc-900/60 border border-slate-100 dark:border-zinc-800/50 backdrop-blur-md shadow-xs hover:border-slate-200 dark:hover:border-zinc-700 transition-all">
              <div className="text-3xl font-extrabold text-cyan-600 dark:text-cyan-400">Free</div>
              <div className="text-sm text-slate-500 dark:text-zinc-400 mt-1 font-medium">Access to Resources</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/60 dark:bg-zinc-900/60 border border-slate-100 dark:border-zinc-800/50 backdrop-blur-md shadow-xs hover:border-slate-200 dark:hover:border-zinc-700 transition-all">
              <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">Direct</div>
              <div className="text-sm text-slate-500 dark:text-zinc-400 mt-1 font-medium">Official Links</div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses/Streams Grid Section */}
      <section id="courses" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-100 dark:border-zinc-900">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Explore Career Tracks
          </h2>
          <p className="mt-4 text-slate-500 dark:text-zinc-400 max-w-xl mx-auto">
            Choose a track to view eligibility, top specializations, admission requirements, and official landing sites.
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-500 dark:text-zinc-400 text-sm">Loading tracks...</p>
          </div>
        ) : displayedCourses.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-500 dark:text-zinc-400">No courses or tracks found. Check back later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedCourses.map((course) => (
              <Link
                key={course.id || course.slug}
                href={`/${course.slug}`}
                className="group bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100/80 dark:border-zinc-800/80 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
              >
                {/* Card image or icon container */}
                <div className="relative h-48 w-full bg-slate-100 dark:bg-zinc-900 flex items-center justify-center overflow-hidden">
                  {course.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={course.image}
                      alt={course.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950/20 dark:to-violet-950/20 flex items-center justify-center">
                      <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                        {course.icon || "🎓"}
                      </span>
                    </div>
                  )}
                  {/* Decorative overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 via-transparent to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {course.name}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-zinc-400 mt-2 line-clamp-3 leading-relaxed">
                      {course.description || "Discover admission criteria, scope, and key fields in this stream."}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between text-sm font-semibold text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-500">
                    <span>Learn More</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 dark:border-zinc-900 bg-white dark:bg-zinc-950/40 py-12 text-center text-sm text-slate-500 dark:text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} PathWay. Empowering students for a better tomorrow.</p>
        </div>
      </footer>
    </div>
  );
}