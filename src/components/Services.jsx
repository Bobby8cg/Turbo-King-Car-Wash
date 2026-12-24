import { business } from '../config/business.js'
import Button from './ui/Button.jsx'
import { CheckIcon, WhatsappIcon } from './ui/Icons.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import ServiceCard from './ui/ServiceCard.jsx'
import { formatPrice } from './ui/formatPrice.js'
import { whatsappLink } from './ui/whatsappLink.js'

function CompareTable() {
  const { services, serviceFeatures, vehicleTypes, servicesSection: copy } = business
  // The first package that includes a feature is where that feature is "new".
  const firstWith = (feature) => services.findIndex((s) => s.includes.includes(feature))

  return (
    <div className="compare">
      <h3 className="compare__title">{copy.compareTitle}</h3>
      <table className="compare__table">
        <thead>
          <tr>
            <th scope="col">{copy.compareFeatureHeading}</th>
            {services.map((service) => (
              <th key={service.name} scope="col">
                {service.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {serviceFeatures.map((feature) => (
            <tr key={feature}>
              <th scope="row">{feature}</th>
              {services.map((service, index) => {
                const included = service.includes.includes(feature)
                return (
                  <td key={service.name}>
                    {included ? (
                      <span
                        className={`compare__mark ${index === firstWith(feature) ? 'compare__mark--new' : ''}`}
                      >
                        <CheckIcon />
                      </span>
                    ) : (
                      <span className="compare__none" />
                    )}
                    <span className="sr-only">{included ? copy.included : copy.notIncluded}</span>
                  </td>
                )
              })}
            </tr>
          ))}
          <tr>
            <th scope="colgroup" colSpan={services.length + 1} className="compare__subheading">
              {copy.priceHeading}
            </th>
          </tr>
          {vehicleTypes.map((type, index) => (
            <tr key={type}>
              <th scope="row">{type}</th>
              {services.map((service) => (
                <td key={service.name} className="compare__price">
                  {formatPrice(service.prices[index])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="compare__note">{copy.note}</p>
    </div>
  )
}

export default function Services() {
  const { services, servicesSection: copy, links, cta, messages } = business

  return (
    <section id="servicios" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} text={copy.text} />
        </Reveal>

        <div className="services__grid">
          {services.map((service, index) => (
            <Reveal key={service.name}>
              <ServiceCard service={service} level={index + 1} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <CompareTable />
          <div className="services__help">
            <p>{copy.helpText}</p>
            {links.whatsapp && (
              <Button href={whatsappLink(links.whatsapp, messages.general)} variant="secondary" icon={<WhatsappIcon />}>
                {cta.whatsapp}
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
