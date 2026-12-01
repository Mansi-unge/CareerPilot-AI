
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  ArrowUpRight,
  ArrowRight,
  Mail,
} from "lucide-react";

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

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group inline-flex w-fit items-center gap-2 text-sm text-neutral-400 transition-colors duration-200 hover:text-white"
    >
      {children}
      <ArrowUpRight
        size={13}
        className="opacity-0 -translate-y-0.5 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-1 group-hover:opacity-100"
      />
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#171717] text-white">
      <div className="container-main">

        {/* Main CTA */}
        <div className="border-b border-white/10 py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#91B69A]">
                Your next step starts here
              </p>

              <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Your next career move starts with a clearer direction.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-400 sm:text-base">
                Bring your career preparation and job search into
                one focused experience with CareerPilot.
              </p>
            </div>

            <Link
              to="/register"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#171717] transition-all duration-300 hover:bg-[#DCE9DE] hover:shadow-lg hover:shadow-white/5"
            >
              Get started
              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Footer navigation */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="group inline-flex items-center gap-2.5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#171717] transition-transform duration-300 group-hover:-rotate-6">
                <BriefcaseBusiness size={19} />
              </span>

              <span className="text-xl font-bold tracking-tight">
                CareerPilot
                <span className="text-[#91B69A]">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-neutral-400">
              A smarter workspace for managing your job search,
              strengthening your profile and navigating your career.
            </p>

            <a
              href="mailto:hello@careerpilot.ai"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#91B69A]"
            >
              <Mail size={16} />
              Get in touch
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Link groups */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-6 text-sm font-semibold text-white">
                {heading}
              </h3>

              <div className="flex flex-col items-start gap-4">
                {links.map((link) => (
                  <FooterLink key={link.label} to={link.to}>
                    {link.label}
                  </FooterLink>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-center">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} CareerPilot AI. All rights reserved.
          </p>

          <p className="text-xs text-neutral-500">
            Built for your next step.
          </p>
        </div>

      </div>
    </footer>
  );
}
