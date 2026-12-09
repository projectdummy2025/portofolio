import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Software Engineering &middot; UI/UX &middot; Business Process Understanding
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Engineering Ideas into Meaningful Solutions.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Software Engineer combining design thinking, software development,
            and business process understanding to build meaningful digital
            solutions.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/works" className={buttonVariants({ size: "lg" })}>
              View Works
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex aspect-4/5 w-full items-center justify-center border border-border bg-muted">
            <span className="px-6 text-center text-sm text-muted-foreground">
              [PROFILE IMAGE]
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
