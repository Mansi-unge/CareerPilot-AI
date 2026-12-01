
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import ProductPreview from "./ProductPreview";

export default function Hero() {
    return (
        <section className="overflow-hidden pb-20 pt-16 sm:pt-24 lg:pb-18 lg:pt-12">
            <div className="container-main">

                <div className="mx-auto mb-12 max-w-4xl text-center">

                    <div className="hero-item mb-4 inline-flex items-center gap-2 rounded-full border border-[#DADDD5] bg-white/70 px-4 py-2">
                        <span className="h-2 w-2 rounded-full bg-[#76967D]" />
                        <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#646D64]">
                            A smarter way to navigate your career
                        </span>
                    </div>

                    <h1 className="hero-item text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-[#171717] sm:text-5xl md:text-6xl lg:text-[74px]">
                        Your next opportunity
                        <br className="hidden sm:block" />
                        starts with a{" "}
                        <span className="font-serif font-normal italic text-[#718675]">
                            smarter
                        </span>{" "}
                        career journey.
                    </h1>

                    <p className="hero-item mx-auto mt-7 max-w-2xl text-base leading-7 text-[#73736D] sm:text-lg sm:leading-8">
                        Discover opportunities, build stronger resumes and
                        manage every step of your job search in one place.
                        Let your next career move be a more informed one.
                    </p>

                    <div className="hero-item mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Link
                            to="/register"
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#171717] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#333333] sm:w-auto"
                        >
                            Start your journey
                            <ArrowRight size={17} />
                        </Link>

                        <a
                            href="#how-it-works"
                            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#DADAD3] bg-white px-6 py-3.5 text-sm font-semibold text-[#333333] transition-colors hover:bg-[#F0F0EA] sm:w-auto"
                        >
                            <Play size={15} />
                            See how it works
                        </a>
                    </div>

                    <p className="hero-item mt-6 text-xs text-[#999991]">
                        Your career information stays in your control.
                    </p>
                </div>

                <div className="hero-preview">
                    <ProductPreview />
                </div>

            </div>
        </section>
    );
}
