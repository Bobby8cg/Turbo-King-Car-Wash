import { business } from '../config/business.js'
import { PhoneIcon, PinIcon, WhatsappIcon } from './ui/Icons.jsx'
import { whatsappLink } from './ui/whatsappLink.js'

// Fixed at the bottom of phones and tablets, so contact is always one tap away.
export default function ActionBar() {
  const { links, cta, contact, messages } = business

  return (
    <nav className="action-bar" aria-label={cta.barLabel}>
      {links.whatsapp && (
        <a
          className="action-bar__item action-bar__item--main"
          href={whatsappLink(links.whatsapp, messages.general)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsappIcon />
          {cta.whatsapp}
        </a>
      )}
      {links.phone && (
        <a className="action-bar__item" href={links.phone} aria-label={`${cta.call}: ${contact.phoneDisplay}`}>
          <PhoneIcon />
          {cta.call}
        </a>
      )}
      <a className="action-bar__item" href={links.directions} target="_blank" rel="noopener noreferrer">
        <PinIcon />
        {cta.directions}
      </a>
    </nav>
  )
}
