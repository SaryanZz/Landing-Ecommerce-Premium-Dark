import { Star } from 'lucide-react'

const TestimonialCard = ({ testimonial }) => {
  return (
    <article className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-lg shadow-black/20">
      <div className="mb-4 flex gap-1 text-cyan-300">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={`${testimonial.name}-${index}`} size={16} fill="currentColor" />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-zinc-200">"{testimonial.quote}"</p>
      <div className="mt-5">
        <p className="font-medium text-white">{testimonial.name}</p>
        <p className="text-xs uppercase tracking-wider text-zinc-400">{testimonial.role}</p>
      </div>
    </article>
  )
}

export default TestimonialCard
