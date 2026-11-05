import { business } from '../config/business.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

// Shows nothing until real testimonials are added in business.js.
export default function Testimonials() {
  const { testimonials, testimonialsSection: copy } = business
  if (!testimonials.length) return null

  return (
    <section className="section testimonials">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
          <div className="testimonials__grid">
            {testimonials.map((item) => (
              <figure key={item.quote} className="quote">
                <blockquote>{item.quote}</blockquote>
                <figcaption>{item.author}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
