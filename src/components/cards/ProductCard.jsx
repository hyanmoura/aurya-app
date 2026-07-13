import './ProductCard.css'
import Text from '../ui/Text'
import Heading from '../ui/Heading'
import Badge from '../ui/Badge'

function formatPrice(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function ProductCard({ product, onClick }) {
  const { name, category, price, originalPrice, rating, badge } = product

  return (
    <button type="button" className="product-card" onClick={onClick}>
      <div className="product-card__image">
        <div className="product-card__placeholder" />
        {badge && <Badge className="product-card__badge">{badge}</Badge>}
      </div>
      <div className="product-card__info">
        <Text variant="overline" color="muted">{category}</Text>
        <Heading level={4} className="product-card__name">{name}</Heading>
        <div className="product-card__footer">
          <div className="product-card__prices">
            <span className="product-card__price">{formatPrice(price)}</span>
            {originalPrice && (
              <span className="product-card__original">{formatPrice(originalPrice)}</span>
            )}
          </div>
          {rating && (
            <Text variant="caption" color="gold">★ {rating}</Text>
          )}
        </div>
      </div>
    </button>
  )
}
