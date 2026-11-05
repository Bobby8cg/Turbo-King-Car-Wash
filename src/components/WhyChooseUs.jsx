import { business } from '../config/business.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function WhyChooseUs() {
  const { eyebrow, title, points } = business.whyChooseUs

  return (
    <section className="section why">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} />
          <ol className="why__grid">
            {points.map((point, index) => (
              <li key={point.title} className="why__point">
                <span className="why__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
