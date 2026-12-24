import { business } from '../config/business.js'
import Button from './ui/Button.jsx'
import { StarIcon } from './ui/Icons.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

// Shows nothing until real testimonials are added in business.js.
export default function Testimonials() {
  const { testimonials, testimonialsSection: copy, links } = business
  if (!testimonials.length) return null

  return (
    <section className="section testimonials">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
          <div className="testimonials__grid">
            {testimonials.map((item) => (
              <figure key={item.quote} className="quote">
                <span className="quote__stars" role="img" aria-label={`${item.stars} ${copy.starsLabel}`}>
                  {Array.from({ length: item.stars }, (_, i) => (
                    <StarIcon key={i} />
                  ))}
                </span>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  {item.author} · {copy.source}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="testimonials__more">
            <Button href={links.directions} variant="secondary">
              {copy.seeAll}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
