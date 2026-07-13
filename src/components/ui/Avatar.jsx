import './Avatar.css'

function getInitials(name) {
  if (!name) return '?'
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function Avatar({ name, src, size = 'md', className = '' }) {
  const classes = ['avatar', `avatar--${size}`, className].filter(Boolean).join(' ')

  if (src) {
    return <img src={src} alt={name || 'Avatar'} className={classes} />
  }

  return (
    <div className={classes} aria-label={name}>
      {getInitials(name)}
    </div>
  )
}
