import { Link } from 'react-router-dom'
import './Breadcrumbs.css'

// items: [{ label, to }] — last item renders as plain text (current page)
function Breadcrumbs({ items = [] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        return (
          <span key={item.label} className="breadcrumbs__item">
            {isLast || !item.to ? (
              <span className="breadcrumbs__current">{item.label}</span>
            ) : (
              <Link to={item.to}>{item.label}</Link>
            )}
            {!isLast && <span className="breadcrumbs__sep">/</span>}
          </span>
        )
      })}
    </nav>
  )
}

export default Breadcrumbs
