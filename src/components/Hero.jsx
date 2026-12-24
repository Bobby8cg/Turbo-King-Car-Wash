import { business } from '../config/business.js'
import Button from './ui/Button.jsx'
import HeroVideo from './ui/HeroVideo.jsx'
import { ClockIcon, PhoneIcon, PinIcon, WhatsappIcon } from './ui/Icons.jsx'
import { whatsappLink } from './ui/whatsappLink.js'

export default function Hero() {
  const { hero, cta, links, contact, hoursShort, shortAddress, messages } = business

  return (
    <section id="inicio" className="hero">
      <picture>
        <source media="(max-width: 767px)" srcSet={hero.imageMobile} />
        <img className="hero__image" src={hero.image} alt={hero.imageAlt} fetchPriority="high" />
      </picture>
      <HeroVideo
        video={hero.video}
        videoMobile={hero.videoMobile}
        labels={{ pause: hero.pauseVideo, play: hero.playVideo }}
      />
      <div className="hero__overlay" />

      <div className="container hero__content">
        <div className="hero__inner">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>{hero.title}</h1>
          <p className="hero__text">{hero.text}</p>

          <div className="hero__actions">
            <Button href={links.directions} icon={<PinIcon />}>
              {cta.primary}
            </Button>
            <Button href="#servicios" variant="on-dark">
              {cta.secondary}
            </Button>
          </div>

          <div className="hero__trust">
            <span className="icon-line hero__trust-hours">
              <ClockIcon />
              {hoursShort}
            </span>
            <span className="icon-line">
              <PinIcon />
              {shortAddress}
            </span>
            {links.phone && (
              <a className="icon-line" href={links.phone}>
                <PhoneIcon />
                {contact.phoneDisplay}
              </a>
            )}
            {links.whatsapp && (
              <a
                className="icon-line"
                href={whatsappLink(links.whatsapp, messages.general)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsappIcon />
                {cta.whatsapp}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
