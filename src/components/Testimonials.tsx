import { testimonials } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <Reveal key={testimonial.name} variant="slide" delay={index * 0.1}>
          <blockquote className="h-full rounded-3xl border border-white/5 bg-slate-950/60 p-6 shadow-elevated">
            <p className="text-sm text-slate-200">“{testimonial.quote}”</p>
            <footer className="mt-6">
              <p className="font-semibold text-ivory">{testimonial.name}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                {testimonial.role}
              </p>
            </footer>
          </blockquote>
        </Reveal>
      ))}
    </div>
  );
}
