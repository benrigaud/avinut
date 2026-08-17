import { Link } from 'react-router-dom'
import { asset } from '../lib/asset'
import './Breadcrumbs.css'

// items: [{ label, to, icon }] — last item renders as plain text (current page)
// icon: true renders a home icon instead of the label text (for the first item)
function Breadcrumbs({ items = [] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <div className="breadcrumbs__container">
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          const content = item.icon ? (
            <span
              className="breadcrumbs__icon"
              style={{
                maskImage: `url(${asset('/images/icons/icon-home.svg')})`,
                WebkitMaskImage: `url(${asset('/images/icons/icon-home.svg')})`,
              }}
            />
          ) : (
            item.label
          )

          return (
            <span key={item.label} className="breadcrumbs__item">
              {isLast ? (
                <span className="breadcrumbs__current">{content}</span>
              ) : item.to ? (
                <Link to={item.to} aria-label={item.icon ? item.label : undefined}>
                  {content}
                </Link>
              ) : (
                <span aria-label={item.icon ? item.label : undefined}>{content}</span>
              )}
              {!isLast && <span className="breadcrumbs__sep">/</span>}
            </span>
          )
        })}
      </div>
    </nav>
  )
}

export default Breadcrumbs
