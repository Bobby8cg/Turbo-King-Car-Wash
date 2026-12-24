import { business } from '../config/business.js'
import Button from './ui/Button.jsx'
import { WhatsappIcon } from './ui/Icons.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import { formatPrice } from './ui/formatPrice.js'
import { whatsappLink } from './ui/whatsappLink.js'

export default function Detailing() {
  const { detailing, vehicleTypes, links, messages, cta } = business
  if (!detailing.items.length) return null

  return (
    <section id="detallado" className="section detailing">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={detailing.eyebrow} title={detailing.title} text={detailing.text} />
          <div className="compare">
            <table className="compare__table">
              <thead>
                <tr>
                  <th scope="col">{detailing.serviceHeading}</th>
                  {vehicleTypes.map((type) => (
                    <th key={type} scope="col">
                      {type}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {detailing.items.map((item) => (
                  <tr key={item.name}>
                    <th scope="row">{item.name}</th>
                    {item.prices.map((price, index) => (
                      <td key={vehicleTypes[index]} className="compare__price">
                        {formatPrice(price)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="compare__note">{detailing.note}</p>
          </div>
          <div className="services__help">
            <p>{detailing.helpText}</p>
            {links.whatsapp && (
              <Button
                href={whatsappLink(links.whatsapp, messages.detailing)}
                variant="secondary"
                icon={<WhatsappIcon />}
              >
                {cta.askDetailing}
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
