import './PageHeader.css'
import Heading from '../ui/Heading'
import Text from '../ui/Text'

export default function PageHeader({ title, subtitle, action }) {
  return (
    <header className="page-header">
      <div className="page-header__text">
        {subtitle && (
          <Text variant="overline" color="muted">{subtitle}</Text>
        )}
        {title && <Heading level={2}>{title}</Heading>}
      </div>
      {action && <div className="page-header__action">{action}</div>}
    </header>
  )
}
