import { useState } from 'react'
import AppLayout from '../../components/layout/AppLayout'
import PageHeader from '../../components/layout/PageHeader'
import ProductCard from '../../components/cards/ProductCard'
import Text from '../../components/ui/Text'
import { mockProducts } from '../../services/mockData'
import './Shop.css'

const CATEGORIES = ['Todos', 'Skincare', 'Protocolo', 'Nutrição', 'Corpo']

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filteredProducts =
    activeCategory === 'Todos'
      ? mockProducts
      : mockProducts.filter((p) => p.category === activeCategory)

  return (
    <AppLayout>
      <PageHeader
        subtitle="Curadoria exclusiva"
        title="Loja"
      />

      <div className="shop motion-stagger">
        <div className="shop__categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`shop__category${activeCategory === cat ? ' shop__category--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <Text variant="caption" color="muted" className="shop__count">
          {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''}
        </Text>

        <div className="shop__grid motion-stagger-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
