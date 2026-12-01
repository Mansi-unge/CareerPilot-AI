
import {
  FileText,
  Search,
  Target,
  ChartNoAxesCombined,
  BriefcaseBusiness,
  MessagesSquare,
  ArrowUpRight,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const features = [
  {
    icon: FileText,
    number: "01",
    title: "Resume intelligence",
    description:
      "Create professional resumes, improve existing content and tailor your experience to specific job requirements.",
    label: "Resume Builder",
  },
  {
    icon: Search,
    number: "02",
    title: "Smarter job discovery",
    description:
      "Explore opportunities aligned with your skills, preferred roles, experience and career goals.",
    label: "Job Discovery",
  },
  {
    icon: Target,
    number: "03",
    title: "Job compatibility",
    description:
      "Understand how your current profile compares with a job's requirements and identify missing skills.",
    label: "Job Matching",
  },
  {
    icon: BriefcaseBusiness,
    number: "04",
    title: "Application management",
    description:
      "Keep track of companies, application stages, interview schedules and important follow-ups.",
    label: "Job Tracker",
  },
  {
    icon: MessagesSquare,
    number: "05",
    title: "Interview preparation",
    description:
      "Prepare role-specific technical, HR and project-based questions using your resume and job description.",
    label: "Interview Assistant",
  },
  {
    icon: ChartNoAxesCombined,
    number: "06",
    title: "Career insights",
    description:
      "Understand your career strengths, skill gaps and job-search progress through meaningful analytics.",
    label: "Career Analytics",
  },
];

export default function FeaturesSection() {
  return (
    <section className="section-spacing bg-[#F5F5F2]">
      <div className="container-main">

        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="WHAT CAREERPILOT OFFERS"
            title="Everything you need to move your career forward."
            description="A connected set of tools designed to support every important stage of your job search."
          />

          <a
            href="/features"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] transition-colors hover:text-[#718675]"
          >
            Explore all features
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className="feature-card group flex min-h-[270px] flex-col rounded-xl border border-[#E5E5DE] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C7D3C7] hover:shadow-[0_12px_35px_rgba(0,0,0,0.04)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFF2EC] text-[#657E68]">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-medium text-[#B0B0A8]">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-semibold tracking-tight">
                  {feature.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#777770]">
                  {feature.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#EEEEEA] pt-4">
                  <span className="text-xs font-medium text-[#718675]">
                    {feature.label}
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="text-[#A3A39B] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#718675]"
                  />
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
