import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";

export function ClosingCta() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-20 sm:py-24 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s build something meaningful.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80">
            Explore my work, or reach out to discuss how I can help turn ideas
            into thoughtful, well-built solutions.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <Link
            href="/works"
            className={buttonVariants({ variant: "secondary", size: "lg" })}
          >
            View Works
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <Link
            href="/contact"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className:
                "border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
            })}
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
