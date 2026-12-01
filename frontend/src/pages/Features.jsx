import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  Target,
  ClipboardList,
  MessageSquareText,
  TrendingUp,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import useScrollReveal from "../components/animations/useScrollReveal";
gsap.registerPlugin(ScrollTrigger);
const features = [
  {
    id: "resume-builder",
    number: "01",
    icon: FileText,
    title: "Resume Builder",
    description:
      "Create a clear, professional resume that presents your experience, skills, and achievements effectively.",
    benefits: [
      "Organize your experience and education",
      "Present relevant skills clearly",
      "Build a resume tailored to your career goals",
    ],
  },
  {
    id: "job-discovery",
    number: "02",
    icon: Search,
    title: "Smarter Job Discovery",
    description:
      "Explore opportunities that align with your skills, interests, and career direction.",
    benefits: [
      "Discover relevant job opportunities",
      "Spend less time searching through unrelated roles",
      "Keep your career goals in focus",
    ],
  },
  {
    id: "job-compatibility",
    number: "03",
    icon: Target,
    title: "Job Compatibility",
    description:
      "Understand how your profile compares with a job's requirements and identify areas worth improving.",
    benefits: [
      "Review relevant job requirements",
      "Recognize matching skills and experience",
      "Identify potential skill gaps",
    ],
  },
  {
    id: "application-tracking",
    number: "04",
    icon: ClipboardList,
    title: "Application Tracking",
    description:
      "Keep your job search organized by managing applications and monitoring their progress in one place.",
    benefits: [
      "Keep track of applied positions",
      "Record application progress",
      "Stay organized throughout your search",
    ],
  },
  {
    id: "interview-preparation",
    number: "05",
    icon: MessageSquareText,
    title: "Interview Preparation",
    description:
      "Prepare for interviews with structured practice and guidance focused on the roles you're pursuing.",
    benefits: [
      "Practice common interview questions",
      "Prepare examples from your experience",
      "Approach interviews with greater confidence",
    ],
  },
  {
    id: "career-insights",
    number: "06",
    icon: TrendingUp,
    title: "Career Insights",
    description:
      "Get a clearer picture of your strengths, development areas, and possible next steps.",
    benefits: [
      "Review your current skills",
      "Recognize areas for development",
      "Make more informed career decisions",
    ],
  },
];


function FeatureOverview() {
  const overviewRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".overview-feature-card");

      gsap.fromTo(
        cards,
        {
          autoAlpha: 0,
          y: 65,
          scale: 0.96,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",

          scrollTrigger: {
            trigger: overviewRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, overviewRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={overviewRef}
      className="bg-white py-16 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section Heading */}
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-lg font-semibold uppercase tracking-[0.16em] text-emerald-700">
            One connected workspace
          </p>

          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Everything you need to move forward
          </h2>

          <p className="mt-4 leading-7 text-neutral-600">
            CareerPilot brings important parts of your job search together,
            helping you stay organized from preparation to application.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <a
                key={feature.id}
                href={`#${feature.id}`}
                className="overview-feature-card group rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#76967D]/50 hover:shadow-xl hover:shadow-neutral-900/5"
              >
                {/* Icon and Number */}
                <div className="mb-8 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F0E9] text-emerald-900 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={21} strokeWidth={1.8} />
                  </span>

                  <span className="text-sm font-medium text-neutral-400">
                    {feature.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-neutral-900">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  {feature.description}
                </p>

                {/* Explore Link */}
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
                  Explore feature

                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </a>
            );
          })}

        </div>
      </div>
    </section>
  );
}


function FeatureDetails() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Respect accessibility preferences
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".feature-detail");

      cards.forEach((card, index) => {
        // Even cards enter from left, odd cards from right
        const fromLeft = index % 2 === 0;

        gsap.fromTo(
          card,
          {
            autoAlpha: 0,
            x: fromLeft ? -100 : 100,
            y: 35,
          },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F5F5F2] py-16 sm:py-14"
    >
      <div className="mx-auto max-w-7xl space-y-5 px-5 sm:space-y-8 sm:px-8">

        {features.map((feature, index) => {
          const Icon = feature.icon;
          const reversed = index % 2 !== 0;

          return (
            <article
              id={feature.id}
              key={feature.id}
              className={`feature-detail grid scroll-mt-28 gap-8 overflow-hidden rounded-3xl border border-neutral-200 bg-white p-7 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-16 ${
                reversed ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Feature Information */}
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F0E9] text-emerald-900">
                    <Icon size={21} strokeWidth={1.8} />
                  </span>

                  <span className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                    Feature {feature.number}
                  </span>
                </div>

                <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
                  {feature.title}
                </h2>

                <p className="mt-4 max-w-xl leading-7 text-neutral-600">
                  {feature.description}
                </p>
              </div>

              {/* Benefits Card */}
              <div className="rounded-2xl bg-[#F5F5F2] p-6 transition-colors duration-300 hover:bg-[#EFF2EC] sm:p-8">
                <p className="mb-5 text-sm font-semibold text-neutral-900">
                  How it helps
                </p>

                <ul className="space-y-4">
                  {feature.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm leading-6 text-neutral-700"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-emerald-800"
                      />

                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}

      </div>
    </section>
  );
}

export default function Features() {
  const pageRef = useRef(null);

  useScrollReveal(pageRef);

  return (
    <div ref={pageRef} className="min-h-screen overflow-x-clip bg-[#F5F5F2]">
      <Navbar />

      <main>
        <section className="relative overflow-hidden px-5 pb-16 pt-20 sm:px-8 sm:pb-14 sm:pt-14">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="hero-item mb-5 text-lg font-semibold uppercase tracking-[0.18em] text-emerald-800">
                CareerPilot features
              </p>

              <h1 className="hero-item text-4xl font-semibold leading-[1.12] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
                A more organized way to build your career.
              </h1>

              <p className="hero-item mt-6 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
                From building your resume to preparing for interviews,
                CareerPilot brings your career preparation and job search
                into one focused experience.
              </p>

              <div className="hero-item mt-8 flex flex-wrap gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
                >
                  Get started
                  <ArrowUpRight size={16} className="ml-2" />
                </Link>

                <a
                  href="#feature-overview"
                  className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:border-neutral-500"
                >
                  Explore features
                </a>
              </div>
            </div>
          </div>
        </section>

        <div id="feature-overview" className="scroll-mt-20">
          <FeatureOverview />
        </div>

        <FeatureDetails />

        <section className="bg-neutral-950 px-5 py-20 text-white sm:px-8 sm:py-14">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Take the next step
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Make your next career move with more clarity.
              </h2>
              <p className="mt-5 leading-7 text-neutral-300">
                Bring your career preparation and job search into one place
                with CareerPilot.
              </p>

              <Link
                to="/register"
                className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-emerald-100"
              >
                Get started
                <ArrowUpRight size={16} className="ml-2" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}