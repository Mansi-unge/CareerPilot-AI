
import {
  LayoutDashboard,
  BriefcaseBusiness,
  FileText,
  ChartNoAxesCombined,
  Search,
  Bell,
  ArrowUpRight,
  MapPin,
  Clock3,
  Target,
} from "lucide-react";

const jobs = [
  {
    company: "Acme Technologies",
    role: "Frontend Developer",
    location: "Remote",
    match: "94%",
    type: "Full-time",
  },
  {
    company: "Northstar Labs",
    role: "React Developer",
    location: "Bangalore",
    match: "89%",
    type: "Internship",
  },
  {
    company: "Vertex Digital",
    role: "Full Stack Developer",
    location: "Pune",
    match: "86%",
    type: "Full-time",
  },
];

export default function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[1050px]">
      {/* Soft decorative background */}
      <div className="absolute -inset-5 -z-10 rounded-3xl bg-[#E9EAE3]" />

      <div className="overflow-hidden rounded-xl border border-[#E2E2DC] bg-white shadow-[0_25px_70px_rgba(0,0,0,0.08)]">

        {/* Browser bar */}
        <div className="flex h-11 items-center justify-between border-b border-[#EEEEEA] px-4">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5B0A9]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5D19B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#A6C8AA]" />
          </div>

          <span className="hidden text-[10px] text-[#A0A09A] sm:block">
            app.careerpilot.ai
          </span>

          <div className="w-10" />
        </div>

        <div className="flex min-h-[390px]">

          {/* Sidebar */}
          <aside className="hidden w-[190px] shrink-0 border-r border-[#EEEEEA] bg-[#FAFAF8] p-4 sm:block">
            <div className="mb-8 flex items-center gap-2">
              <BriefcaseBusiness size={17} />
              <span className="text-xs font-bold">CareerPilot</span>
            </div>

            <p className="mb-3 text-[9px] font-semibold uppercase tracking-widest text-[#A0A09A]">
              Workspace
            </p>

            <div className="space-y-2.5 text-[11px]">
              <div className="flex items-center gap-2 rounded-md bg-[#E9EDE8] p-2 font-semibold">
                <LayoutDashboard size={13} />
                Overview
              </div>

              <div className="flex items-center gap-2 p-2 text-[#73736D]">
                <Search size={13} />
                Find Jobs
              </div>

              <div className="flex items-center gap-2 p-2 text-[#73736D]">
                <FileText size={13} />
                My Resumes
              </div>

              <div className="flex items-center gap-2 p-2 text-[#73736D]">
                <Target size={13} />
                Job Matches
              </div>

              <div className="flex items-center gap-2 p-2 text-[#73736D]">
                <ChartNoAxesCombined size={13} />
                Analytics
              </div>
            </div>

            <div className="mt-12 rounded-lg bg-[#F0F0EA] p-3">
              <p className="text-[10px] font-semibold">
                Your next step
              </p>
              <p className="mt-1 text-[9px] leading-4 text-[#73736D]">
                Complete your profile to improve job matches.
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#DDDDD5]">
                <div className="h-full w-[75%] rounded-full bg-[#76967D]" />
              </div>
              <p className="mt-1 text-[9px] text-[#73736D]">
                75% complete
              </p>
            </div>
          </aside>

          {/* Dashboard content */}
          <main className="min-w-0 flex-1 p-4 sm:p-6">

            {/* Top bar */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[9px] text-[#999991]">
                  MONDAY, DECEMBER 01
                </p>
                <h3 className="mt-1 text-sm font-semibold sm:text-base">
                  Good morning, Alex
                </h3>
              </div>

              <button
                type="button"
                aria-label="Notifications preview"
                className="rounded-full border border-[#EEEEEA] p-2"
              >
                <Bell size={14} />
              </button>
            </div>

            {/* Statistics */}
            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["24", "Matched jobs"],
                ["08", "Applications"],
                ["03", "Interviews"],
                ["92%", "Profile score"],
              ].map(([number, label]) => (
                <div
                  key={label}
                  className="rounded-lg border border-[#EEEEEA] p-3"
                >
                  <p className="text-lg font-semibold tracking-tight sm:text-xl">
                    {number}
                  </p>
                  <p className="mt-1 text-[9px] text-[#92928A] sm:text-[10px]">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Jobs header */}
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-semibold">
                  Recommended opportunities
                </h4>
                <p className="mt-1 text-[9px] text-[#999991]">
                  Based on your career profile
                </p>
              </div>

              <span className="text-[10px] font-medium text-[#718675]">
                View all <ArrowUpRight className="inline" size={11} />
              </span>
            </div>

            {/* Job rows */}
            <div className="space-y-2">
              {jobs.map((job) => (
                <div
                  key={job.company}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[#EEEEEA] p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-semibold sm:text-xs">
                      {job.role}
                    </p>

                    <p className="mt-1 truncate text-[9px] text-[#999991]">
                      {job.company}
                    </p>

                    <div className="mt-2 hidden items-center gap-3 text-[9px] text-[#92928A] sm:flex">
                      <span className="flex items-center gap-1">
                        <MapPin size={10} />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock3 size={10} />
                        {job.type}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <span className="rounded-md bg-[#EAF0EA] px-2 py-1 text-[10px] font-semibold text-[#56735B]">
                      {job.match}
                    </span>
                    <p className="mt-2 text-[8px] text-[#999991]">
                      Match
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}
