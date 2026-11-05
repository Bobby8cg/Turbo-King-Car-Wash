// A link when given href, otherwise a real <button>.
// Links starting with "#" stay on the page. tel: and mailto: open the phone or
// mail app. Everything else opens in a new tab.
export default function Button({ href, variant = 'primary', icon, children, ...rest }) {
  const className = `btn btn--${variant}`

  if (!href) {
    return (
      <button className={className} {...rest}>
        {icon}
        {children}
      </button>
    )
  }

  const opensNewTab = /^https?:/.test(href)
  return (
    <a
      className={className}
      href={href}
      {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {icon}
      {children}
    </a>
  )
}
