import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import CategoryMenu from '../components/CategoryMenu'
import ProductCard from '../components/ProductCard'
import './ProductPage.css'

const bicycleProducts = {
  'Accesorios para bicicletas': [
    {
      id: 'b1',
      name: 'Lentes de Ciclismo Fotocromáticos Filtro UV400',
      price: 1950,
      image: '/docs/img/foto30_113.png',
      category: 'Lentes',
    },
    {
      id: 'b2',
      name: 'Guantes de Ciclismo Con Almohadillas',
      price: 581,
      image: '/docs/img/productos33_22803.jpg',
      category: 'Guantes',
    },
    {
      id: 'b3',
      name: 'Cascos Profesionales',
      price: 944,
      image: '/docs/img/productos33_24024.jpg',
      category: 'Cascos',
    },
    {
      id: 'b4',
      name: 'Luces LED para Bicicleta',
      price: 624,
      image: '/docs/img/productos33_25975.jpg',
      category: 'Iluminación',
    },
  ],
  'Equipo de ciclismo': [
    {
      id: 'b5',
      name: 'Maillot Profesional De Ciclismo',
      price: 850,
      image: '/docs/img/productos31_25928.jpg',
      category: 'Ropa',
    },
    {
      id: 'b6',
      name: 'Pantalones Acolchados',
      price: 950,
      image: '/docs/img/productos31_25942.jpg',
      category: 'Ropa',
    },
    {
      id: 'b7',
      name: 'Casco De Seguridad Profesional',
      price: 1200,
      image: '/docs/img/productos31_19658.jpg',
      category: 'Cascos',
    },
  ],
  'Piezas de bicicletas': [
    {
      id: 'b8',
      name: 'Cadena de Bicicleta Premium',
      price: 450,
      image: '/docs/img/productos33_24024.jpg',
      category: 'Piezas',
    },
    {
      id: 'b9',
      name: 'Cambios Shimano 21 Velocidades',
      price: 1200,
      image: '/docs/img/productos31_25975.jpg',
      category: 'Piezas',
    },
    {
      id: 'b10',
      name: 'Frenos de Disco Hidráulicos',
      price: 800,
      image: '/docs/img/productos33_25975.jpg',
      category: 'Piezas',
    },
  ],
  'Ofertas': [
    {
      id: 'b11',
      name: 'Pack Protección Completa',
      price: 2500,
      image: '/docs/img/productos33_24043.jpg',
      category: 'Oferta',
    },
    {
      id: 'b12',
      name: 'Bundle Inicio Ciclismo',
      price: 3000,
      image: '/docs/img/productos33_22803.jpg',
      category: 'Oferta',
    },
  ],
}

export default function Bicycles() {
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState('Accesorios para bicicletas')

  const categories = Object.keys(bicycleProducts)
  const currentProducts =
    bicycleProducts[activeCategory as keyof typeof bicycleProducts] || []

  return (
    <div className="product-page">
      <div className="page-header">
        <h1>{t('bicycles.title')}</h1>
        <p>{t('bicycles.description')}</p>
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
