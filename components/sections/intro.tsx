export function Intro() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Approach
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Design-driven and business-aware.
          </h2>
        </div>
        <div className="lg:col-span-8">
          <p className="text-lg leading-relaxed text-foreground">
            I approach software as more than implementation. I start by
            understanding the people who use it and the processes it must fit
            into&mdash;then design and build solutions that connect user needs,
            technical execution, and business reality.
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            My background spans UI/UX and product design, frontend and full-stack
            development, and hands-on exposure to manufacturing and business
            operations. That range shapes how I translate requirements into
            systems that are usable, maintainable, and aligned with how work
            actually happens.
          </p>
          <dl className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <dt className="font-heading text-sm font-semibold text-foreground">
                Design Thinking
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Understanding user needs, problems, and flows before committing
                to a solution.
              </dd>
            </div>
            <div>
              <dt className="font-heading text-sm font-semibold text-foreground">
                Software Development
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Translating requirements into frontend, backend, and full-stack
                implementations.
              </dd>
            </div>
            <div>
              <dt className="font-heading text-sm font-semibold text-foreground">
                Business Process
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Grounding technology decisions in operational and process
                realities.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
