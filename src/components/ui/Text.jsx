import './Text.css'

const VARIANTS = ['body', 'caption', 'label', 'overline']
const COLORS = ['primary', 'secondary', 'muted', 'gold', 'light']

export default function Text({
  children,
  as: Tag = 'p',
  variant = 'body',
  color = 'primary',
  className = '',
  ...props
}) {
  const classes = [
    'text',
    `text--${VARIANTS.includes(variant) ? variant : 'body'}`,
    `text--${COLORS.includes(color) ? color : 'primary'}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  )
}
