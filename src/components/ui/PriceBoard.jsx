import { useState } from 'react'
import { business } from '../../config/business.js'
import Button from './Button.jsx'
import { CheckIcon, WhatsappIcon } from './Icons.jsx'
import { formatPrice } from './formatPrice.js'
import { whatsappLink } from './whatsappLink.js'

// The shop's price board for phones and tablets: choose a vehicle to see its
// prices, choose a package, and ask about it on WhatsApp.
export default function PriceBoard() {
  const { services, vehicleTypes, servicesSection: copy, links, cta, messages } = business
  const [vehicle, setVehicle] = useState(0)
  const [selected, setSelected] = useState(0)
  const service = services[selected]

  return (
    <div className="board">
      <fieldset>
        <legend>{copy.vehicleQuestion}</legend>
        <div className="board__vehicles">
          {vehicleTypes.map((type, index) => (
            <label key={type}>
              <input
                type="radio"
                name="vehicle"
                checked={vehicle === index}
                onChange={() => setVehicle(index)}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="board__packages" aria-label={copy.packageHeading}>
        {services.map(({ name, summary, color, prices }, index) => (
          <label key={name} style={{ '--package': color }}>
            <input
              type="radio"
              name="package"
              checked={selected === index}
              onChange={() => setSelected(index)}
            />
            <span className="board__row">
              <span className="board__mark">
                <CheckIcon />
              </span>
              <span className="board__name">
                <strong>{name}</strong> {summary}
              </span>
              <span className="board__price">{formatPrice(prices[vehicle])}</span>
            </span>
          </label>
        ))}
      </fieldset>

      {links.whatsapp && (
        <Button
          href={whatsappLink(links.whatsapp, messages.package.replace('{paquete}', service.name))}
          icon={<WhatsappIcon />}
        >
          {cta.askPackage} {service.name} · {formatPrice(service.prices[vehicle])}
        </Button>
      )}
    </div>
  )
}
