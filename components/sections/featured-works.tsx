import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/sections/section-heading";

// Placeholder data only. Replace with confirmed project details when available.
const featuredWorks = [
  {
    title: "[PROJECT TITLE]",
    category: "UI/UX",
    description:
      "[SHORT PROJECT DESCRIPTION] \u2014 replace with the project summary and evidence once confirmed.",
    role: "[ROLE]",
    year: "[PROJECT YEAR]",
  },
  {
    title: "[PROJECT TITLE]",
    category: "Software Engineering",
    description:
      "[SHORT PROJECT DESCRIPTION] \u2014 replace with the project summary and evidence once confirmed.",
    role: "[ROLE]",
    year: "[PROJECT YEAR]",
  },
  {
    title: "[PROJECT TITLE]",
    category: "Case Study",
    description:
      "[SHORT PROJECT DESCRIPTION] \u2014 replace with the project summary and evidence once confirmed.",
    role: "[ROLE]",
    year: "[PROJECT YEAR]",
  },
];

export function FeaturedWorks() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Selected Works"
          title="A few things I've been building."
          description="A selection of projects spanning design and engineering. Details and case studies are being prepared."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredWorks.map((work, index) => (
            <Card key={index} className="bg-card ring-border">
              <div className="flex aspect-16/10 items-center justify-center border-b border-border bg-muted">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  [PROJECT IMAGE]
                </span>
              </div>
              <CardHeader>
                <Badge variant="secondary">{work.category}</Badge>
                <CardTitle className="mt-2 text-base">{work.title}</CardTitle>
                <CardDescription>{work.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  {work.role} &middot; {work.year}
                </p>
              </CardContent>
              <CardFooter className="justify-between text-xs text-muted-foreground">
                <span>[PROJECT LINK]</span>
                <span>Details coming soon</span>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/works"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
          >
            View all works
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
