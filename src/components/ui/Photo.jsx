import { photoSrcSet } from './photoSrcSet.js'

// Fixed-ratio image (the ratio is set in CSS) that always fills its frame.
export default function Photo({ src, alt, sizes = '100vw' }) {
  return (
    <div className="photo">
      <img src={src} srcSet={photoSrcSet(src)} sizes={sizes} alt={alt} loading="lazy" decoding="async" />
    </div>
  )
}
