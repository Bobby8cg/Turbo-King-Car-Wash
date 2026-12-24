import { business } from '../config/business.js'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Waiting() {
  const { eyebrow, title, text, points } = business.waiting

  return (
    <section className="section waiting">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} text={text} />
          <ol className="waiting__grid">
            {points.map((point) => (
              <li key={point.title} className="waiting__point">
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
