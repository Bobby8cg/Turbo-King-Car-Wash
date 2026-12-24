// Small inline icons. Decorative only, so they are hidden from screen readers.
function Svg({ children, filled = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const CrownIcon = () => (
  <Svg filled>
    <path d="M4.500 18.500 3 7.500l5 3.800L12 5l4 6.300 5-3.800-1.500 11Z" />
  </Svg>
)

export const PhoneIcon = () => (
  <Svg>
    <path d="M22 16.900v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.200a2 2 0 0 1 2.100-.5c.9.300 1.800.6 2.800.7a2 2 0 0 1 1.700 2Z" />
  </Svg>
)

export const WhatsappIcon = () => (
  <Svg>
    <path d="M3 21l1.700-4.900A8.500 8.500 0 1 1 8 19.400Z" />
    <path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-1 .7a4 4 0 0 1-1.700-1.700l.7-1-1-2Z" />
  </Svg>
)

export const MailIcon = () => (
  <Svg>
    <rect x="2.500" y="5" width="19" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Svg>
)

export const PinIcon = () => (
  <Svg>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Svg>
)

export const ClockIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="9.500" />
    <path d="M12 6.500V12l3.500 2" />
  </Svg>
)

export const MenuIcon = () => (
  <Svg>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
)

export const CloseIcon = () => (
  <Svg>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
)

export const CheckIcon = () => (
  <Svg>
    <path d="m5 12.500 4.500 4.500L19 7.500" />
  </Svg>
)

export const PlusIcon = () => (
  <Svg>
    <path d="M12 5v14M5 12h14" />
  </Svg>
)

export const PauseIcon = () => (
  <Svg>
    <path d="M9 6v12M15 6v12" />
  </Svg>
)

export const PlayIcon = () => (
  <Svg filled>
    <path d="M8 5.500v13l10.500-6.500Z" />
  </Svg>
)

export const StarIcon = () => (
  <Svg filled>
    <path d="m12 2.500 2.900 6.200 6.800.8-5 4.600 1.300 6.700-6-3.300-6 3.300 1.300-6.700-5-4.600 6.800-.8Z" />
  </Svg>
)
