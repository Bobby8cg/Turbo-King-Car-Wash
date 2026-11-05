import { business } from '../config/business.js'
import { PinIcon } from './ui/Icons.jsx'
import Photo from './ui/Photo.jsx'
import Reveal from './ui/Reveal.jsx'

export default function About() {
  const { about, links, shortAddress } = business

  return (
    <section id="nosotros" className="section about">
      <div className="container">
        <Reveal className="about__grid">
          <Photo src={about.image} alt={about.imageAlt} sizes="(max-width: 899px) 100vw, 640px" />
          <div className="about__text">
            <p className="eyebrow">{about.eyebrow}</p>
            <h2>{about.title}</h2>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a
              className="icon-line about__address"
              href={links.directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              <PinIcon />
              {shortAddress}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
