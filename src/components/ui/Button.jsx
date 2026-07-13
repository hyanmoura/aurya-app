import './Button.css'

const VARIANTS = ['primary', 'secondary', 'ghost', 'outline']
const SIZES = ['sm', 'md', 'lg']

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  className = '',
  ...props
}) {
  const classes = [
    'btn',
    `btn--${VARIANTS.includes(variant) ? variant : 'primary'}`,
    `btn--${SIZES.includes(size) ? size : 'md'}`,
    fullWidth && 'btn--full',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  )
}
