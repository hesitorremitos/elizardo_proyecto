import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import CategoryMenu from '../components/CategoryMenu'
import ProductCard from '../components/ProductCard'
import './ProductPage.css'

const motorcycleProducts = {
  'Accesorios para motocicletas': [
    {
      id: 'm1',
      name: 'Soporte Ajustable Rockbros Para Celular',
      price: 624.5,
      image: '/docs/img/productos33_24043.jpg',
      category: 'Soporte',
    },
    {
      id: 'm2',
      name: 'Máscaras Termicas de Ciclismo Motocross',
      price: 581,
      image: '/docs/img/productos33_22803.jpg',
      category: 'Máscaras',
    },
    {
      id: 'm3',
      name: 'Guantes Con Forro Termico',
      price: 944,
      image: '/docs/img/productos33_24024.jpg',
      category: 'Guantes',
    },
    {
      id: 'm4',
      name: 'Soporte Ajustable Rockbros',
      price: 624,
      image: '/docs/img/productos33_25975.jpg',
      category: 'Soporte',
    },
  ],
  'Indumentaria de ciclismo': [
    {
      id: 'm5',
      name: 'Jersey Profesional',
      price: 750,
      image: '/docs/img/productos31_25928.jpg',
      category: 'Ropa',
    },
    {
      id: 'm6',
      name: 'Pantalones Ciclismo',
      price: 850,
      image: '/docs/img/productos31_25942.jpg',
      category: 'Ropa',
    },
  ],
  'Piezas de bicicletas': [
    {
      id: 'm7',
      name: 'Cadena de Bicicleta Profesional',
      price: 450,
      image: '/docs/img/productos31_19658.jpg',
      category: 'Piezas',
    },
    {
      id: 'm8',
      name: 'Cambios de Bicicleta',
      price: 1200,
      image: '/docs/img/productos31_25975.jpg',
      category: 'Piezas',
    },
  ],
  'Ofertas': [
    {
      id: 'm9',
      name: 'Pack Completo de Accesorios',
      price: 1500,
      image: '/docs/img/productos33_25975.jpg',
      category: 'Oferta',
    },
    {
      id: 'm10',
      name: 'Bundle de Protección',
      price: 1200,
      image: '/docs/img/productos33_24024.jpg',
      category: 'Oferta',
    },
  ],
}

export default function Motorcycles() {
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState('Accesorios para motocicletas')

  const categories = Object.keys(motorcycleProducts)
  const currentProducts =
    motorcycleProducts[activeCategory as keyof typeof motorcycleProducts] || []

  return (
    <div className="product-page">
      <div className="page-header">
        <h1>{t('motorcycles.title')}</h1>
        <p>{t('motorcycles.description')}</p>
      </div>

      <div className="container">
        <div className="product-layout">
          <aside className="sidebar">
            <CategoryMenu
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </aside>

          <main className="products-section">
            <div className="products-grid">
              {currentProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  onAddToCart={() => alert(`${product.name} agregado al carrito`)}
                />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
