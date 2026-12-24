import { business } from '../config/business.js'
import Button from './ui/Button.jsx'
import { CheckIcon, CrownIcon, WhatsappIcon } from './ui/Icons.jsx'
import Photo from './ui/Photo.jsx'
import PriceBoard from './ui/PriceBoard.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import { formatPrice } from './ui/formatPrice.js'
import { whatsappLink } from './ui/whatsappLink.js'

function Package({ service, level }) {
  const { serviceFeatures, vehicleTypes, servicesSection: copy, links, cta, messages } = business

  return (
    <article className="package" style={{ '--package': service.color }}>
      <div className="package__name">
        <h3>{service.name}</h3>
        <span className="crowns" aria-hidden="true">
          {Array.from({ length: level }, (_, i) => (
            <CrownIcon key={i} />
          ))}
        </span>
      </div>

      <ul className="package__includes">
        {serviceFeatures.map((feature) => {
          const included = service.includes.includes(feature)
          return (
            <li key={feature} className={included ? '' : 'is-missing'}>
              {included && <CheckIcon />}
              <span className="sr-only">{included ? copy.included : copy.notIncluded}: </span>
              {feature}
            </li>
          )
        })}
      </ul>

      <dl className="package__prices">
        {service.prices.map((price, index) => (
          <div key={vehicleTypes[index]}>
            <dt>{vehicleTypes[index]}</dt>
            <dd>{formatPrice(price)}</dd>
          </div>
        ))}
      </dl>

      {links.whatsapp && (
        <Button
          href={whatsappLink(links.whatsapp, messages.package.replace('{paquete}', service.name))}
          variant="secondary"
          icon={<WhatsappIcon />}
        >
          {cta.askPackage} {service.name}
        </Button>
      )}
    </article>
  )
}

export default function Services() {
  const { services, vehicleTypes, servicesSection: copy, links, cta, messages } = business

  return (
    <section id="servicios" className="section">
      <div className="container">
        <Reveal className="services__intro">
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} text={copy.text} />
          <Photo src={copy.image} alt={copy.imageAlt} />
        </Reveal>

        <Reveal>
          {/* Below 1200px the table gives way to the price board. CSS shows only one. */}
          <PriceBoard />
          <div className="packages">
            {/* Each package repeats these labels for screen readers. */}
            <div className="packages__head" aria-hidden="true">
              <span>{copy.packageHeading}</span>
              <span>{copy.includesHeading}</span>
              {vehicleTypes.map((type) => (
                <span key={type}>{type}</span>
              ))}
            </div>
            {services.map((service, index) => (
              <Package key={service.name} service={service} level={index + 1} />
            ))}
          </div>
          <p className="compare__note">{copy.note}</p>
          <div className="services__help">
            <p>{copy.helpText}</p>
            {links.whatsapp && (
              <Button
                href={whatsappLink(links.whatsapp, messages.general)}
                variant="secondary"
                icon={<WhatsappIcon />}
              >
                {cta.whatsapp}
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
