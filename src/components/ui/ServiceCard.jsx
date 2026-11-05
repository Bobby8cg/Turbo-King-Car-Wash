import Photo from './Photo.jsx'
import { CrownIcon } from './Icons.jsx'

export default function ServiceCard({ service, level }) {
  return (
    <article className="service-card">
      <div className="service-card__media">
        <Photo
          src={service.image}
          alt={service.imageAlt}
          sizes="(max-width: 639px) 100vw, (max-width: 1099px) 50vw, 300px"
        />
        <span className="service-card__adds">{service.adds}</span>
      </div>
      <div className="service-card__body">
        <h3 className="service-card__title">
          {service.name}
          <span className="crowns" aria-hidden="true">
            {Array.from({ length: level }, (_, i) => (
              <CrownIcon key={i} />
            ))}
          </span>
        </h3>
        <p className="service-card__description">{service.description}</p>
      </div>
    </article>
  )
}
