export default function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="heading__text">{text}</p>}
    </div>
  )
}
