
import { ArrowUpRight, Check } from "lucide-react";

const points = [
  "Understand where your skills fit",
  "Create resumes tailored to opportunities",
  "Keep every application organized",
  "Prepare with greater confidence",
];

export default function ValueProposition() {
  return (
    <section className="border-y border-[#E8E8E2] bg-white py-20 lg:py-14">
      <div className="container-main grid items-center gap-12 lg:grid-cols-2 lg:gap-24">

        <div className="scroll-reveal">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#718675]">
            THE CHALLENGE
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[48px]">
            Job searching shouldn't feel like a full-time job.
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-[#73736D]">
            Opportunities are spread across platforms.
            Resumes need constant attention. Interviews,
            applications and follow-ups become difficult
            to manage.
          </p>

          <p className="mt-4 max-w-lg leading-8 text-[#73736D]">
            CareerPilot brings these activities into one
            organized workspace, helping you make better
            decisions throughout your job search.
          </p>
        </div>

        <div className="scroll-reveal rounded-xl bg-[#F5F5F2] p-7 sm:p-10">
          <div className="mb-7 flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              A more organized approach
            </h3>

            <ArrowUpRight size={20} className="text-[#718675]" />
          </div>

          <div className="space-y-6">
            {points.map((point, index) => (
              <div key={point} className="flex items-center gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DFE9DF]">
                  <Check size={16} className="text-[#56735B]" />
                </span>

                <span className="text-sm font-medium text-[#44443F]">
                  {point}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-9 border-t border-[#E0E0D9] pt-6">
            <p className="text-sm leading-6 text-[#73736D]">
              One workspace. A clearer process. More intentional
              career decisions.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
