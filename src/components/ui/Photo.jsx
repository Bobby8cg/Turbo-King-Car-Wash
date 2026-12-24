// Fixed-ratio image (the ratio is set in CSS) that always fills its frame.
export default function Photo({ src, alt }) {
  return (
    <div className="photo">
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  )
}
