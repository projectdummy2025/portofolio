import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { SectionHeading } from "@/components/sections/section-heading";

// Derived from information-architecture.md (Journey Page content).
// Only confirmed items are listed; no dates or details are invented.
export const journeySteps = [
  "Electronics education",
  "Product development and sewing experience",
  "UI/UX learning and practice",
  "Frontend development",
  "Full-stack development",
  "Full-stack internship",
  "Manufacturing and MRP implementation support internship",
];

export function JourneyPreview() {
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Professional Journey"
          title="A path shaped across disciplines."
          description="Experience spanning electronics, product development, design, and software engineering."
        />

        <ol className="mt-12 space-y-0">
          {journeySteps.map((step, index) => (
            <li
              key={step}
              className="flex gap-4 border-t border-border py-5 last:border-b"
            >
              <span className="font-heading text-xs font-medium tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-base text-foreground">{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <Link
            href="/journey"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
          >
            Explore the full journey
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
