import { business } from '../config/business.js'
import { CrownIcon } from './ui/Icons.jsx'
import { whatsappLink } from './ui/whatsappLink.js'

const currentYear = new Date().getFullYear()

export default function Footer() {
  const { name, wordmark, wordmarkSuffix, tagline, address, hours, links, contact, contactSection, footer, messages } =
    business

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a className="wordmark" href="#inicio">
              <CrownIcon />
              <span>
                {wordmark} <span className="wordmark__suffix">{wordmarkSuffix}</span>
              </span>
            </a>
            <p className="footer__tagline">{tagline}</p>
            <p className="footer__tagline">
              <a href={links.directions} target="_blank" rel="noopener noreferrer">
                {address}
              </a>
            </p>
          </div>

          <div>
            <h3>{contactSection.hoursLabel}</h3>
            <ul className="footer__list">
              {hours.map((row) => (
                <li key={row.days}>
                  {row.days}: {row.time}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>{contactSection.eyebrow}</h3>
            <ul className="footer__list">
              {links.phone && (
                <li>
                  <a href={links.phone}>{contact.phoneDisplay}</a>
                </li>
              )}
              {links.whatsapp && (
                <li>
                  <a
                    href={whatsappLink(links.whatsapp, messages.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp {contact.whatsappDisplay}
                  </a>
                </li>
              )}
              {links.email && (
                <li className="footer__email">
                  <a href={links.email}>{contact.email}</a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <p className="footer__bottom">
          © {currentYear} {name}. {footer.rights}
        </p>
      </div>
    </footer>
  )
}
