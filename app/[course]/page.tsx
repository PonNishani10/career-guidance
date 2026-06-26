import Link from "next/link";
import { courses } from "../../data/courses";
import { supabase } from "../../lib/supabase";

interface College {
  name: string;
  location: string;
}

interface Resource {
  name: string;
  url: string;
}

interface CourseData {
  name: string;
  slug: string;
  image?: string;
  icon?: string;
  description: string;
  about: string;
  eligibility: string;
  departments: string[];
  admissionProcess: string;
  totalColleges: string | number;
  topColleges: College[];
  careerOpportunities: string[];
  officialResources: Resource[];
  themeColor: {
    gradient: string;
    primary: string;
    lightBg: string;
    border: string;
    badge: string;
    iconBg: string;
  };
}

// Helper to fetch and merge data from Supabase and local courses
async function getCourseData(slug: string): Promise<CourseData | null> {
  const localItem = courses.find((c) => c.slug === slug);
  if (!localItem) return null;

  try {
    const { data: dbItem, error } = await supabase
      .from("courses")
      .select("*")
      .eq("slug", slug)
      .single();

    if (!error && dbItem) {
      // Safely parse arrays if they are stored as strings or JSON in Supabase
      const parseField = (val: any): string[] => {
        if (!val) return [];
        if (Array.isArray(val)) return val;
        if (typeof val === "string") {
          try {
            const parsed = JSON.parse(val);
            if (Array.isArray(parsed)) return parsed;
          } catch {
            return val.split(",").map((s) => s.trim());
          }
        }
        return [];
      };

      return {
        ...localItem,
        name: dbItem.name || localItem.name,
        // Prioritize Supabase image if it exists
        image: dbItem.image || localItem.image,
        description: dbItem.description || localItem.description,
        about: dbItem.about || localItem.about,
        admissionProcess: dbItem.admission || localItem.admissionProcess,
        careerOpportunities: dbItem.careers ? parseField(dbItem.careers) : localItem.careerOpportunities,
        departments: dbItem.departments ? parseField(dbItem.departments) : localItem.departments,
      };
    }
  } catch (e) {
    console.error(`Supabase fetch failed for slug '${slug}', using local fallback.`, e);
  }

  return localItem;
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course: slug } = await params;
  const course = await getCourseData(slug);

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Course Not Found</h1>
        <p className="text-slate-500 dark:text-zinc-400 mt-2 max-w-md">
          The career track you are looking for does not exist or has been removed.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-500/10"
        >
          Return Home
        </Link>
      </div>
    );
  }

  const { themeColor } = course;

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 selection:bg-indigo-500 selection:text-white pb-20">
      
      {/* Sticky Sub-Header / Back Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-100 dark:border-zinc-900 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 transition-all group"
              title="Back to home"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent hidden sm:inline">
                PathWay
              </span>
              <span className="text-slate-300 dark:text-zinc-700 hidden sm:inline">|</span>
              <span className="text-sm font-semibold text-slate-600 dark:text-zinc-300 max-w-[200px] truncate">
                {course.name} Details
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/ai"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-xs"
            >
              💡 Ask AI Advisor
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Header Section */}
      <section className="relative overflow-hidden py-16 md:py-24 border-b border-slate-100 dark:border-zinc-900">
        {/* Colorful Gradient Blob */}
        <div className={`absolute top-0 right-0 w-[40%] h-[150%] bg-gradient-to-br ${themeColor.gradient} opacity-15 dark:opacity-20 blur-3xl pointer-events-none rounded-full -z-10`}></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
            
            {/* Styled Icon Container */}
            <div className={`h-16 w-16 md:h-24 md:w-24 rounded-2xl md:rounded-3xl ${themeColor.lightBg} border ${themeColor.border} flex items-center justify-center text-4xl md:text-5xl shadow-sm relative group`}>
              <div className={`absolute inset-0 rounded-2xl md:rounded-3xl bg-gradient-to-br ${themeColor.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              {course.icon || "🎓"}
            </div>

            {/* Course Title and Badges */}
            <div className="flex-1">
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {course.name}
              </h1>
              <p className="mt-3 text-lg text-slate-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
                {course.description}
              </p>

              {/* Stats & Badges Grid */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${themeColor.badge}`}>
                  🏫 {course.totalColleges} Colleges
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-100/50 dark:border-emerald-900/30">
                  ⚡ Eligible: 12th Pass
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-cyan-50 text-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300 border border-cyan-100/50 dark:border-cyan-900/30">
                  🎯 Highly Rated
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Grid Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Sidebar (Desktop only) */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800/80 p-5 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-4">
                Page Outline
              </h3>
              <nav className="space-y-1">
                <a
                  href="#about"
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800/50 transition-all border-l-2 border-transparent hover:border-indigo-500"
                >
                  About the Course
                </a>
                <a
                  href="#eligibility"
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800/50 transition-all border-l-2 border-transparent hover:border-indigo-500"
                >
                  Eligibility Criteria
                </a>
                <a
                  href="#departments"
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800/50 transition-all border-l-2 border-transparent hover:border-indigo-500"
                >
                  Departments & Fields
                </a>
                <a
                  href="#admission"
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800/50 transition-all border-l-2 border-transparent hover:border-indigo-500"
                >
                  Admission Process
                </a>
                <a
                  href="#colleges"
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800/50 transition-all border-l-2 border-transparent hover:border-indigo-500"
                >
                  Top Colleges
                </a>
                <a
                  href="#careers"
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800/50 transition-all border-l-2 border-transparent hover:border-indigo-500"
                >
                  Career Options
                </a>
                <a
                  href="#resources"
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800/50 transition-all border-l-2 border-transparent hover:border-indigo-500"
                >
                  Official Links
                </a>
              </nav>
            </div>

            {/* Quick AI Counselling Assist Card */}
            <div className="bg-gradient-to-br from-indigo-900 to-violet-950 text-white rounded-2xl p-5 shadow-md border border-indigo-900/50 relative overflow-hidden group">
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:scale-125 transition-transform duration-500"></div>
              <h4 className="text-base font-bold">Unsure about {course.name}?</h4>
              <p className="text-xs text-indigo-200 mt-2 leading-relaxed">
                Consult Pathway's AI counselor to analyze your profile and find if {course.name} aligns with your career goals.
              </p>
              <Link
                href="/ai"
                className="mt-4 w-full inline-flex items-center justify-center py-2.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-950 text-xs font-bold transition-all shadow-xs"
              >
                Start Counseling Session
              </Link>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-12">
            
            {/* Section: About */}
            <section id="about" className="scroll-mt-24 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800/80 p-6 md:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg ${themeColor.lightBg} ${themeColor.primary}`}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  About the Course
                </h2>
              </div>
              <p className="text-slate-600 dark:text-zinc-300 leading-relaxed text-[15px] whitespace-pre-line">
                {course.about}
              </p>
            </section>

            {/* Section: Eligibility */}
            <section id="eligibility" className="scroll-mt-24 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800/80 p-6 md:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Eligibility Criteria
                </h2>
              </div>
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-zinc-900/50 border border-slate-100 dark:border-zinc-800/40">
                <p className="text-slate-700 dark:text-zinc-300 leading-relaxed text-[15px] font-medium">
                  {course.eligibility}
                </p>
              </div>
            </section>

            {/* Section: Departments & Specializations */}
            <section id="departments" className="scroll-mt-24 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800/80 p-6 md:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg ${themeColor.lightBg} ${themeColor.primary}`}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Departments & Specializations
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.departments.map((dept, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800/80 hover:border-slate-200 dark:hover:border-zinc-700 hover:shadow-xs transition-all flex items-start gap-3 group"
                  >
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${themeColor.badge}`}>
                      {index + 1}
                    </span>
                    <span className="text-sm font-semibold text-slate-700 dark:text-zinc-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                      {dept}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section: Admission Process */}
            <section id="admission" className="scroll-mt-24 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800/80 p-6 md:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Admission Process
                </h2>
              </div>

              <div className="relative border-l-2 border-slate-100 dark:border-zinc-800 ml-4 pl-6 space-y-6 py-2">
                <div className="relative">
                  <span className={`absolute -left-[35px] top-0 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-white dark:ring-zinc-900 text-xs font-bold text-white ${themeColor.iconBg}`}>
                    1
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">Entrance Exams / Merit Registration</h4>
                  <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                    Apply and sit for required examinations (national, state-level, or university specific) or register on merit-based university portals.
                  </p>
                </div>

                <div className="relative">
                  <span className={`absolute -left-[35px] top-0 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-white dark:ring-zinc-900 text-xs font-bold text-white ${themeColor.iconBg}`}>
                    2
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">Centralized Counseling & Option Entry</h4>
                  <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                    Participate in online counseling sessions, upload verified certificates, and submit preferences of colleges and courses.
                  </p>
                </div>

                <div className="relative">
                  <span className={`absolute -left-[35px] top-0 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-white dark:ring-zinc-900 text-xs font-bold text-white ${themeColor.iconBg}`}>
                    3
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">Seat Allocation & Verification</h4>
                  <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                    Seats are allocated based on merit ranking and option choices. Pay the initial admission fees and verify your documents at nodal centers.
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4.5 rounded-xl bg-indigo-50/30 dark:bg-indigo-950/10 border border-indigo-100/50 dark:border-indigo-900/30 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                <span className="font-bold text-indigo-900 dark:text-indigo-300">Detailed admission info:</span> {course.admissionProcess}
              </div>
            </section>

            {/* Section: Top Colleges */}
            <section id="colleges" className="scroll-mt-24 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800/80 p-6 md:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-cyan-50 text-cyan-600 dark:bg-cyan-950/20 dark:text-cyan-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Top Colleges / Universities
                </h2>
              </div>

              <div className="overflow-hidden border border-slate-100 dark:border-zinc-800 rounded-xl">
                <table className="min-w-full divide-y divide-slate-100 dark:divide-zinc-800 text-left">
                  <thead className="bg-slate-50 dark:bg-zinc-900/50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">College Name</th>
                      <th scope="col" className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-zinc-800 bg-white dark:bg-zinc-900">
                    {course.topColleges.map((college, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                        <td className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                          <span className="text-base text-slate-400 dark:text-zinc-500">🏛️</span>
                          {college.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500 dark:text-zinc-400">
                          <span className="inline-flex items-center gap-1">
                            📍 {college.location}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section: Career Opportunities */}
            <section id="careers" className="scroll-mt-24 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800/80 p-6 md:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-950/20 dark:text-purple-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Career Opportunities & Roles
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.careerOpportunities.map((career, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50/50 dark:bg-zinc-900/50 border border-slate-100 dark:border-zinc-800/60 hover:border-slate-200 dark:hover:border-zinc-700 transition-all flex items-center gap-3"
                  >
                    <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm font-semibold text-slate-700 dark:text-zinc-200">
                      {career}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section: Official Resources */}
            <section id="resources" className="scroll-mt-24 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800/80 p-6 md:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Official Admission Resources
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.officialResources.map((res, idx) => (
                  <a
                    key={idx}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-5 rounded-xl border border-slate-100 dark:border-zinc-800 bg-white hover:bg-slate-50/50 dark:bg-zinc-900 dark:hover:bg-zinc-800/30 transition-all flex flex-col justify-between group shadow-2xs hover:shadow-xs"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {res.name}
                      </h4>
                      <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1 truncate">
                        {res.url}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-end text-xs font-semibold text-indigo-600 dark:text-indigo-400 gap-1">
                      <span>Visit Site</span>
                      <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </a>
                ))}
              </div>
            </section>

          </div>
        </div>
      </main>

    </div>
  );
}