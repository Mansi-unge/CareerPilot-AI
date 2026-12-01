
import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Target,
  Lightbulb,
  Layers3,
  ShieldCheck,
  Users,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import useScrollReveal from "../components/animations/useScrollReveal";

const principles = [
  {
    icon: Compass,
    title: "Clarity over complexity",
    description:
      "Career tools should make the next step easier to understand, not create more confusion.",
  },
  {
    icon: Target,
    title: "Purposeful progress",
    description:
      "Every part of the experience should help users make meaningful progress toward their career goals.",
  },
  {
    icon: Lightbulb,
    title: "Useful intelligence",
    description:
      "Technology should provide relevant insights that help people make more informed decisions.",
  },
  {
    icon: ShieldCheck,
    title: "User-centered experience",
    description:
      "Career information and decisions should remain understandable and under the user's control.",
  },
];

const capabilities = [
  {
    icon: Layers3,
    title: "Connected tools",
    description:
      "Bring resume preparation, job discovery, applications, and interview preparation into one experience.",
  },
  {
    icon: Users,
    title: "Built around people",
    description:
      "Support different career goals with an experience designed around individual needs and progress.",
  },
  {
    icon: Lightbulb,
    title: "A clearer direction",
    description:
      "Help users understand their skills, recognize opportunities, and identify possible next steps.",
  },
];

function AboutHero() {
  return (
    <section className="px-5 pb-20 pt-20 sm:px-8  sm:py-14">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="hero-item mb-5 text-lg font-semibold uppercase tracking-[0.18em] text-emerald-800">
            About CareerPilot
          </p>

          <h1 className="hero-item max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            Helping you navigate your career with greater clarity.
          </h1>

          <p className="hero-item mt-6 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
            CareerPilot is designed to bring important parts of career
            preparation and job searching together, so you can spend less
            time managing the process and more time moving forward.
          </p>

          <div className="hero-item mt-8 flex flex-wrap gap-3">
            <Link
              to="/features"
              className="inline-flex items-center rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
            >
              Explore features
              <ArrowUpRight size={16} className="ml-2" />
            </Link>

            <a
              href="#our-mission"
              className="inline-flex items-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:border-neutral-500"
            >
              Our mission
              <ArrowRight size={16} className="ml-2" />
            </a>
          </div>
        </div>

        <div className="hero-preview relative">
          <div className="rounded-[2rem] border border-neutral-200 bg-white p-4 shadow-xl shadow-neutral-900/5 sm:p-6">
            <div className="rounded-2xl bg-[#E8F0E9] p-7 sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-emerald-900">
                <Compass size={25} strokeWidth={1.7} />
              </div>

              <p className="mt-12 text-sm font-medium text-emerald-900">
                Your career journey
              </p>

              <h2 className="mt-3 max-w-sm text-3xl font-semibold leading-tight tracking-tight text-neutral-950">
                A clearer path, one step at a time.
              </h2>

              <div className="mt-9 space-y-3">
                {[
                  "Understand your strengths",
                  "Explore relevant opportunities",
                  "Prepare for your next move",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-emerald-900/10 bg-white/75 p-3"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-900 text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-neutral-800">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyCareerPilot() {
  return (
    <section className="bg-white py-20 sm:py-14">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <p className="mb-4 text-lg font-semibold uppercase tracking-[0.16em] text-emerald-800">
            Why CareerPilot
          </p>

          <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
            A job search can feel like managing several different journeys.
          </h2>

          <p className="mt-6 leading-8 text-neutral-600">
            Resumes, job listings, applications, interview preparation,
            and career planning often happen across different tools and
            platforms. Keeping everything organized can become a challenge.
          </p>

          <p className="mt-4 leading-8 text-neutral-600">
            CareerPilot aims to bring these activities into a more connected
            experience, helping users understand where they are and what
            they can work on next.
          </p>
        </div>

        <div className="rounded-3xl bg-[#F5F5F2] p-7 sm:p-10">
          <p className="text-sm font-semibold text-neutral-500">
            The CareerPilot approach
          </p>

          <div className="mt-8 space-y-7">
            {[
              ["01", "Prepare", "Build and organize your career profile."],
              ["02", "Discover", "Explore opportunities that fit your direction."],
              ["03", "Develop", "Recognize strengths and areas to improve."],
              ["04", "Progress", "Keep your applications and next steps organized."],
            ].map(([number, title, description]) => (
              <div key={number} className="flex gap-4">
                <span className="text-sm font-semibold text-emerald-800">
                  {number}
                </span>
                <div>
                  <h3 className="font-semibold text-neutral-900">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-neutral-600">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionVision() {
  return (
    <section id="our-mission" className="scroll-mt-24 bg-[#F5F5F2] py-20 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-lg font-semibold uppercase tracking-[0.16em] text-emerald-800">
            Our direction
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
            Built around a simple idea: career progress should feel clearer.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-neutral-950 p-8 text-white sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
              <Target size={23} />
            </div>

            <p className="mt-10 text-sm font-semibold uppercase tracking-wider text-emerald-300">
              Our mission
            </p>

            <h3 className="mt-4 text-2xl font-semibold leading-snug sm:text-3xl">
              Make career preparation and job searching more organized,
              accessible, and actionable.
            </h3>

            <p className="mt-5 leading-7 text-neutral-300">
              We aim to give people a connected place to prepare, explore,
              organize, and take their next career steps.
            </p>
          </article>

          <article className="rounded-3xl border border-neutral-200 bg-white p-8 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F0E9] text-emerald-900">
              <Compass size={23} />
            </div>

            <p className="mt-10 text-sm font-semibold uppercase tracking-wider text-emerald-800">
              Our vision
            </p>

            <h3 className="mt-4 text-2xl font-semibold leading-snug text-neutral-950 sm:text-3xl">
              A more confident and informed career journey for everyone.
            </h3>

            <p className="mt-5 leading-7 text-neutral-600">
              We envision a career experience where people can better
              understand their potential, evaluate opportunities, and
              navigate professional growth.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ProductPhilosophy() {
  return (
    <section className="bg-white py-20 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-lg font-semibold uppercase tracking-[0.16em] text-emerald-800">
            What guides us
          </p>

          <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
            Technology should make career decisions easier to navigate.
          </h2>

          <p className="mt-5 leading-7 text-neutral-600">
            These principles shape the experience we want CareerPilot
            to provide.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle) => {
            const Icon = principle.icon;

            return (
              <article
                key={principle.title}
                className="about-card rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-neutral-900/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F0E9] text-emerald-900">
                  <Icon size={21} strokeWidth={1.8} />
                </div>

                <h3 className="mt-7 text-lg font-semibold text-neutral-900">
                  {principle.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-neutral-600">
                  {principle.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhatCareerPilotBringsTogether() {
  return (
    <section className="bg-[#F5F5F2] py-20 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-4 text-lg font-semibold uppercase tracking-[0.16em] text-emerald-800">
              One connected experience
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
              Your career journey has many parts. Bring them together.
            </h2>

            <p className="mt-5 leading-8 text-neutral-600">
              CareerPilot is designed to connect the activities that
              contribute to career preparation and job searching.
            </p>

            <Link
              to="/features"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 hover:text-emerald-700"
            >
              Discover all features
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-white p-6"
                >
                  <Icon size={22} className="text-emerald-800" />

                  <h3 className="mt-5 font-semibold text-neutral-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutCTA() {
  return (
    <section className="bg-neutral-950 px-5 py-20 text-white sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="mb-4 text-lg font-semibold uppercase tracking-[0.16em] text-emerald-300">
            Your next step starts here
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Take a more organized approach to your career journey.
          </h2>

          <p className="mt-5 leading-7 text-neutral-300">
            Explore what CareerPilot can help you bring together.
          </p>

          <Link
            to="/features"
            className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-emerald-100"
          >
            Explore CareerPilot
            <ArrowUpRight size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  const pageRef = useRef(null);

  useScrollReveal(pageRef);

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-[#F5F5F2]">
      <Navbar />

      <main>
        <AboutHero />
        <WhyCareerPilot />
        <MissionVision />
        <ProductPhilosophy />
        <WhatCareerPilotBringsTogether />
        <AboutCTA />
      </main>

      <Footer />
    </div>
  );
}
