
import {
  UserRound,
  BrainCircuit,
  Search,
  TrendingUp,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const steps = [
  {
    number: "01",
    icon: UserRound,
    title: "Build your profile",
    description:
      "Add your education, experience, projects and skills to create a complete professional profile.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Understand your strengths",
    description:
      "Analyze your profile, discover suitable roles and identify opportunities to improve.",
  },
  {
    number: "03",
    icon: Search,
    title: "Discover opportunities",
    description:
      "Find relevant jobs, evaluate compatibility and create resumes suited to each opportunity.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Manage your progress",
    description:
      "Track applications, prepare for interviews and make informed career decisions.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section-spacing bg-white"
    >
      <div className="container-main">

        <div className="mb-12">
          <SectionHeading
            eyebrow="HOW IT WORKS"
            title="From career profile to your next opportunity."
            description="A simple, connected process that brings your job search activities together."
            align="center"
          />
        </div>

        <div className="relative grid gap-10 md:grid-cols-4 md:gap-5">

          {/* Desktop connecting line */}
          <div className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-[#E3E5DC] md:block" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="scroll-reveal relative text-center"
              >
                <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[#E3E5DC] bg-[#F5F5F2] text-[#718675]">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-[#9A9A91]">
                  STEP {step.number}
                </p>

                <h3 className="mt-3 text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-[270px] text-sm leading-7 text-[#777770]">
                  {step.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
