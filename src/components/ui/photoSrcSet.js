// Unsplash resizes on request, so small screens can download smaller files.
const WIDTHS = [600, 1000, 1600]

export function photoSrcSet(src) {
  if (!src.includes('images.unsplash.com')) return undefined
  return WIDTHS.map((w) => `${src.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ')
}
