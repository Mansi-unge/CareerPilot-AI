
import { Link } from "react-router-dom";
import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", to: "/features" },
    { label: "How it works", to: "/#how-it-works" },
  ],
  Company: [
    { label: "About us", to: "/about" },
  ],
  Account: [
    { label: "Log in", to: "/login" },
    { label: "Get started", to: "/register" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-[#E8E8E2] bg-white">
      <div className="container-main py-14">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">

          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#171717] text-white">
                <BriefcaseBusiness size={18} />
              </span>

              <span className="text-lg font-bold">
                CareerPilot<span className="text-[#76967D]">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#777770]">
              A smarter workspace for managing your job search,
              strengthening your profile and navigating your career.
            </p>

            <a
              href="mailto:hello@careerpilot.ai"
              className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#171717] hover:text-[#718675]"
            >
              Get in touch
              <ArrowUpRight size={14} />
            </a>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-5 text-sm font-semibold">
                {heading}
              </h3>

              <div className="flex flex-col gap-4">
                {links.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="text-sm text-[#777770] transition-colors hover:text-[#171717]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#EEEEEA] pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-[#999991]">
            © {new Date().getFullYear()} CareerPilot AI. All rights reserved.
          </p>

          <p className="text-xs text-[#999991]">
            Built to make career journeys more intentional.
          </p>
        </div>

      </div>
    </footer>
  );
}
