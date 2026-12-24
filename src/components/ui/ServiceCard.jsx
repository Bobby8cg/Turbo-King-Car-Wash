import { business } from '../../config/business.js'
import Button from './Button.jsx'
import { CrownIcon, WhatsappIcon } from './Icons.jsx'
import Photo from './Photo.jsx'
import { formatPrice } from './formatPrice.js'
import { whatsappLink } from './whatsappLink.js'

export default function ServiceCard({ service, level }) {
  const { links, cta, messages, servicesSection } = business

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
        <p className="service-card__price">
          {servicesSection.from} {formatPrice(Math.min(...service.prices))}
        </p>
        <p className="service-card__description">{service.description}</p>
        {links.whatsapp && (
          <Button
            href={whatsappLink(links.whatsapp, messages.package.replace('{paquete}', service.name))}
            variant="secondary"
            icon={<WhatsappIcon />}
          >
            {cta.askPackage} {service.name}
          </Button>
        )}
      </div>
    </article>
  )
}
