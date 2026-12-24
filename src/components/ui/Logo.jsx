import { business } from '../../config/business.js'

export default function Logo({ onClick }) {
  return (
    <a className="logo" href="#inicio" onClick={onClick}>
      <img src={business.logo} alt={business.name} width="1224" height="618" />
    </a>
  )
}
