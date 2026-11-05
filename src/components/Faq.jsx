import { business } from '../config/business.js'
import { PlusIcon } from './ui/Icons.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Faq() {
  const { faq, faqSection: copy } = business
  if (!faq.length) return null

  return (
    <section id="preguntas" className="section faq">
      <div className="container">
        <Reveal className="faq__grid">
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
          <div className="faq__list">
            {faq.map((item) => (
              <details key={item.question} className="faq__item">
                <summary>
                  {item.question}
                  <PlusIcon />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
