import { business } from '../config/business.js'
import Button from './ui/Button.jsx'
import HeroVideo from './ui/HeroVideo.jsx'
import { PhoneIcon, PinIcon, WhatsappIcon } from './ui/Icons.jsx'
import { whatsappLink } from './ui/whatsappLink.js'

export default function Hero() {
  const { hero, cta, links, contact, hours, messages } = business

  return (
    <section id="inicio" className="hero">
      <div className="hero__media">
        <picture>
          <source media="(max-width: 767px)" srcSet={hero.imageMobile} />
          <img className="hero__image" src={hero.image} alt={hero.imageAlt} fetchPriority="high" />
        </picture>
        <HeroVideo
          video={hero.video}
          videoMobile={hero.videoMobile}
          labels={{ pause: hero.pauseVideo, play: hero.playVideo }}
        />
      </div>

      <div className="hero__panel">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="hero__text">{hero.text}</p>

        <Button href={links.directions} variant="accent" icon={<PinIcon />}>
          {cta.primary}
        </Button>

        <dl className="hero__hours">
          {hours.map(({ days, time }) => (
            <div key={days}>
              <dt>{days}</dt>
              <dd>{time}</dd>
            </div>
          ))}
        </dl>

        <div className="hero__contact">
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
    </section>
  )
}
