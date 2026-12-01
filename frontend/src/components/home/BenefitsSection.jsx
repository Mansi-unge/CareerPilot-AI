
import { ShieldCheck, Focus, Layers3 } from "lucide-react";

const benefits = [
  {
    icon: Focus,
    title: "More focused job searching",
    description:
      "Spend less time switching between disconnected tools and more time evaluating relevant opportunities.",
  },
  {
    icon: Layers3,
    title: "Your career information in one place",
    description:
      "Build a reusable professional profile that supports resumes, job matching and interview preparation.",
  },
  {
    icon: ShieldCheck,
    title: "Your information stays yours",
    description:
      "Keep control over your professional information. AI should improve how your experience is presented, never invent it.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="section-spacing bg-[#F5F5F2]">
      <div className="container-main">

        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          <div className="scroll-reveal">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#718675]">
              BUILT AROUND YOUR CAREER
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[48px]">
              Better decisions start with better organization.
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-[#73736D]">
              Career growth isn't just about applying to more jobs.
              It's about understanding your strengths, presenting
              your work effectively and taking the right next steps.
            </p>
          </div>

          <div className="space-y-9">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="scroll-reveal flex gap-5 border-b border-[#DFDFD8] pb-8 last:border-0"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#718675]">
                    <Icon size={21} />
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold text-[#9A9A91]">
                      0{index + 1}
                    </p>

                    <h3 className="text-lg font-semibold">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-7 text-[#73736D]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
