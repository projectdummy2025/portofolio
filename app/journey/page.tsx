import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { journeySteps } from "@/components/sections/journey-preview";
import { buttonVariants } from "@/components/ui/button";

// absolute: the root layout template would otherwise render "Journey | Portfolio | Portfolio".
export const metadata: Metadata = {
  title: { absolute: "Journey | Portfolio" },
  description:
    "A chronological look at a professional path spanning electronics, product development, design, and software engineering.",
};

export default function JourneyPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/40">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Professional Journey
            </p>
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              A path shaped across disciplines.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Seven steps in chronological order, from electronics education to
              manufacturing and MRP implementation support.
            </p>
          </div>

          <ol className="mt-12 space-y-4">
            {journeySteps.map((step, index) => (
              <li
                key={step}
                className="flex gap-6 border border-border bg-background p-6"
              >
                <span className="font-heading text-sm font-medium tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                  {step}
                </h2>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Next Step
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              See what came out of the journey.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Browse the selected works, or reach out to discuss what comes
              next.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/works"
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              View Works
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
