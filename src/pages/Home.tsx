import { useTranslation } from 'react-i18next'
import { ShoppingCart } from 'lucide-react'
import Banner from '../components/Banner'
import ProductCard from '../components/ProductCard'
import './Home.css'

const bannerImages = [
  '/docs/img/presentaciones0_8109.jpg',
  '/docs/img/presentaciones0_81.jpg',
  '/docs/img/presentaciones0_8110.jpg',
]

const featuredProduct = {
  id: 'featured',
  name: 'Soporte Ajustable Rockbros De Celular Bicicletas Motos',
  description: 'Viene equipado sin las rieles, aislado, cómodo, de dicho lado tiene sentir de ubicación trasera',
  price: 824.40,
  image: '/docs/img/productos31_25975.jpg',
}

const products = [
  {
    id: '1',
    name: 'Soporte Ajustable Rockbros De Celular Bicicletas Motos',
    price: 797,
    image: '/docs/img/productos31_25928.jpg',
    category: 'Soporte',
    outOfStock: false,
  },
  {
    id: '2',
    name: 'Máscaras Termicas de Ciclismo Motocross Polar',
    price: 581,
    image: '/docs/img/productos31_25942.jpg',
    category: 'Máscaras',
    outOfStock: true,
  },
  {
    id: '3',
    name: 'Guantes Con Forro Termico Polar',
    price: 944,
    image: '/docs/img/productos31_19658.jpg',
    category: 'Guantes',
    outOfStock: false,
  },
  {
    id: '4',
    name: 'Soporte Ajustable Rockbros De Celular',
    price: 624,
    image: '/docs/img/productos31_25975.jpg',
    category: 'Soporte',
    outOfStock: false,
  },
]

const categories = [
  {
    id: 'lentes',
    name: 'Lentes',
    image: '/docs/img/foto30_113.png',
  },
  {
    id: 'guantes',
    name: 'Guantes',
    image: '/docs/img/productos31_25942.jpg',
  },
  {
    id: 'cascos',
    name: 'Cascos',
    image: '/docs/img/productos31_25928.jpg',
  },
]

export default function Home() {
  const { t } = useTranslation()

  return (
    <div className="home">
      <Banner
        images={bannerImages}
        showContent={false}
      />

      <section className="featured-product-section">
        <div className="container">
          <div className="featured-product">
            <div className="featured-image">
              <img src={featuredProduct.image} alt={featuredProduct.name} />
            </div>
            <div className="featured-info">
              <h3>{featuredProduct.name}</h3>
              <p>{featuredProduct.description}</p>
              <div className="featured-price">${featuredProduct.price.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <div className="products-grid">
            {products.map((product, index) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  {product.outOfStock && (
                    <span className="badge-out-of-stock">Agotado</span>
                  )}
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="product-footer">
                    <span className="product-price">br/ {product.price}</span>
                    <button className={`btn-product ${index === 1 ? 'btn-consult' : 'btn-buy'}`}>
                      {index === 1 ? 'Consultar' : (
                        <>
                          <ShoppingCart size={16} />
                          Comprar
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <div className="categories-grid">
            {categories.map((category) => (
              <div key={category.id} className="category-card">
                <div className="category-image">
                  <img src={category.image} alt={category.name} />
                  <div className="category-overlay">
                    <span className="category-name">{category.name}</span>
                    <div style={{ width: '60px', height: '1px', backgroundColor: 'white' }}></div>
                    <span className="category-see-more">Ver más</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
