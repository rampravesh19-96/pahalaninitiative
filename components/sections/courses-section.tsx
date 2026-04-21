import { BriefcaseBusiness, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { courses } from "@/content/courses";

export function CoursesSection() {
  return (
    <section id="courses" className="bg-white py-28 sm:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.42fr] lg:items-end">
          <SectionHeading
            eyebrow="Courses"
            title="Course tracks for one serious destination: selection readiness."
            copy="PAHAL keeps the portfolio focused so students can choose their exam path without losing academic direction."
          />
          <div className="rounded-[1.5rem] border border-midnight/8 bg-ivory p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-oxblood">
              No scattered preparation.
            </p>
            <p className="mt-3 text-sm leading-7 text-graphite/70">
              Banking and Insurance remain the academic center of the brand.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <article
              key={course.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-midnight/8 bg-ivory p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-white hover:shadow-luxury"
            >
              <span className="absolute right-5 top-4 font-serif text-6xl font-semibold text-midnight/[0.045]">
                0{index + 1}
              </span>
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-2xl bg-gold/12 p-3 text-gold">
                  <BriefcaseBusiness aria-hidden="true" className="h-6 w-6" />
                </span>
                <ChevronRight aria-hidden="true" className="h-5 w-5 text-midnight/30 transition group-hover:translate-x-1 group-hover:text-gold" />
              </div>
              <h3 className="mt-7 font-serif text-[1.85rem] font-semibold leading-tight text-midnight">{course.title}</h3>
              <p className="mt-4 text-sm leading-7 text-graphite/72">{course.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
