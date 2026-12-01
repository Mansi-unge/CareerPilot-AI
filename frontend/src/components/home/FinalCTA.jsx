
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function FinalCTA() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:py-14">
      <div className="container-main">
        <div className="scroll-reveal relative overflow-hidden rounded-2xl bg-[#202620] px-7 py-16 text-center text-white sm:px-12 lg:py-20">

          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#B7CDB8]">
              YOUR NEXT CHAPTER
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Make your next career move a more confident one.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#C6CEC5] sm:text-base">
              Bring your career profile, job search and application
              journey together with CareerPilot AI.
            </p>

            <Link
              to="/register"
              className="mt-9 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#E9EAE3]"
            >
              Get started
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div
            aria-hidden="true"
            className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full border border-white/10"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full border border-white/10"
          />

        </div>
      </div>
    </section>
  );
}
