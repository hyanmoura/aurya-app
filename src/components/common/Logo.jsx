import logoImage from '../../assets/images/aurya-logo.png'
import './Logo.css'
import Text from '../ui/Text'

export default function Logo({
  size = 'md',
  showTagline = false,
  variant = 'dark',
  className = '',
}) {
  const classes = ['logo', `logo--${size}`, `logo--${variant}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      <img
        src={logoImage}
        alt="Aurya — Saúde & Estética Avançada"
        className="logo__image"
        draggable={false}
      />
      {showTagline && (
        <Text
          variant="overline"
          color={variant === 'light' ? 'light' : 'muted'}
          className="logo__tagline"
        >
          Saúde & Estética Avançada
        </Text>
      )}
    </div>
  )
}
