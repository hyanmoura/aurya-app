import './Heading.css'

const LEVELS = [1, 2, 3, 4]

export default function Heading({
  children,
  level = 1,
  className = '',
  ...props
}) {
  const Tag = `h${LEVELS.includes(level) ? level : 1}`
  const classes = ['heading', `heading--${level}`, className].filter(Boolean).join(' ')

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  )
}
