import { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import './CategoryMenu.css'

interface CategoryMenuProps {
  categories: string[]
  onCategoryChange: (category: string) => void
  activeCategory: string
}

export default function CategoryMenu({
  categories,
  onCategoryChange,
  activeCategory,
}: CategoryMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleCategoryClick = (category: string) => {
    onCategoryChange(category)
    setIsOpen(false)
  }

  return (
    <div className="category-menu">
      <button className="category-toggle" onClick={toggleMenu}>
        <span>{activeCategory}</span>
        {isOpen ? (
          <ChevronUp size={20} />
        ) : (
          <ChevronDown size={20} />
        )}
      </button>

      <div className={`category-list ${isOpen ? 'open' : ''}`}>
        {categories.map((category) => (
          <button
            key={category}
            className={`category-item ${activeCategory === category ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}
