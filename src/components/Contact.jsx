import { useEffect, useRef, useState } from 'react'
import { business } from '../config/business.js'
import Button from './ui/Button.jsx'
import { MailIcon, PhoneIcon, PinIcon, WhatsappIcon } from './ui/Icons.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import { whatsappLink } from './ui/whatsappLink.js'

// There is no backend: submitting opens WhatsApp (or email) with the message
// already written, and the visitor sends it from there. The confirmation keeps
// a link in case the browser blocked the new tab.
function ContactForm() {
  const { form, services, links, cta, contact } = business
  const [submitted, setSubmitted] = useState(false)
  const [sendLink, setSendLink] = useState('')
  const confirmRef = useRef(null)

  // On a phone the confirmation can appear below the edge of the screen.
  useEffect(() => {
    if (submitted) confirmRef.current?.scrollIntoView({ block: 'nearest' })
  }, [submitted])

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = [
      `${form.greeting} ${data.get('name')}.`,
      data.get('phone') && `${form.phoneLabel}: ${data.get('phone')}`,
      data.get('package') && `${form.packageLabel}: ${data.get('package')}`,
      data.get('message'),
    ]
      .filter(Boolean)
      .join('\n')

    if (links.whatsapp) {
      const link = whatsappLink(links.whatsapp, message)
      window.open(link, '_blank', 'noopener,noreferrer')
      setSendLink(link)
    } else {
      const link = `${links.email}?subject=${encodeURIComponent(form.emailSubject)}&body=${encodeURIComponent(message)}`
      window.location.href = link
      setSendLink(link)
    }
    setSubmitted(true)
  }

  return (
    // Editing a field after submitting makes the prepared message out of date.
    <form className="contact-form" onSubmit={handleSubmit} onChange={() => setSubmitted(false)}>
      <h3>{form.title}</h3>
      <div className="field__row">
        <div className="field">
          <label htmlFor="name">{form.nameLabel}</label>
          <input id="name" name="name" type="text" autoComplete="name" required />
        </div>
        {/* WhatsApp already shows the visitor's number, so only email asks for it. */}
        {!links.whatsapp && (
          <div className="field">
            <label htmlFor="phone">{form.phoneLabel}</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" required />
          </div>
        )}
        <div className="field">
          <label htmlFor="package">{form.packageLabel}</label>
          <select id="package" name="package" defaultValue="">
            <option value="">{form.packagePlaceholder}</option>
            {services.map((service) => (
              <option key={service.name} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">{form.messageLabel}</label>
        <textarea id="message" name="message" placeholder={form.messagePlaceholder} />
      </div>
      <Button type="submit">{links.whatsapp ? form.submitWhatsapp : form.submitEmail}</Button>
      <div role="status">
        {submitted ? (
          <div className="contact-form__confirm" ref={confirmRef}>
            <p className="contact-form__confirm-title">{form.confirmTitle}</p>
            <p>{form.confirmText}</p>
            {sendLink && (
              <Button href={sendLink} icon={links.whatsapp ? <WhatsappIcon /> : <MailIcon />}>
                {links.whatsapp ? form.sendWhatsapp : form.sendEmail}
              </Button>
            )}
            {links.phone && (
              <Button
                href={links.phone}
                variant="secondary"
                icon={<PhoneIcon />}
                aria-label={`${cta.call}: ${contact.phoneDisplay}`}
              >
                {cta.call}
              </Button>
            )}
          </div>
        ) : (
          <p className="contact-form__note">{form.note}</p>
        )}
      </div>
    </form>
  )
}

export default function Contact() {
  const { contactSection: copy, address, hours, links, cta, contact, messages } = business

  return (
    <section id="contacto" className="section contact">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
          <div className="contact__grid">
            <div className="contact__details">
              <div className="contact__block">
                <h3>{copy.addressLabel}</h3>
                <p>{address}</p>
                <Button href={links.directions} icon={<PinIcon />}>
                  {cta.directions}
                </Button>
              </div>

              <div className="contact__block">
                <h3>{copy.hoursLabel}</h3>
                <dl className="contact__hours">
                  {hours.map((row) => (
                    <div key={row.days}>
                      <dt>{row.days}</dt>
                      <dd>{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="contact__block">
                <h3>{copy.contactLabel}</h3>
                <div className="contact__actions">
                  {links.phone && (
                    <Button
                      href={links.phone}
                      variant="secondary"
                      icon={<PhoneIcon />}
                      aria-label={`${cta.call}: ${contact.phoneDisplay}`}
                    >
                      {cta.call}
                    </Button>
                  )}
                  {links.whatsapp && (
                    <Button
                      href={whatsappLink(links.whatsapp, messages.general)}
                      variant="secondary"
                      icon={<WhatsappIcon />}
                    >
                      {cta.whatsapp}
                    </Button>
                  )}
                  {links.email && (
                    <Button href={links.email} variant="secondary" icon={<MailIcon />}>
                      {cta.email}
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {(links.whatsapp || links.email) && <ContactForm />}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
