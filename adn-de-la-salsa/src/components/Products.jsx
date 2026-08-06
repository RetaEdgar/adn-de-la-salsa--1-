import SmartImage from './SmartImage.jsx'
import { IMAGES } from '../images.js'

const PRODUCTS = [
  {
    name: 'Pasta de chile guajillo',
    desc: 'Sabor moderado, dulzón y profundamente aromático. Ideal como base de adobos, salsas rojas y guisos tradicionales.',
    tag: 'Suave – Medio',
    image: IMAGES.guajillo,
    alt: 'Chiles guajillo secos',
  },
  {
    name: 'Pasta de chile pasilla',
    desc: 'Notas ahumadas y terrosas con un toque de picor intenso. Perfecta para moles, marinados y platillos con carácter.',
    tag: 'Medio – Picante',
    image: IMAGES.pasilla,
    alt: 'Chiles pasilla secos',
  },
]

export default function Products() {
  return (
    <section id="productos" className="products">
      <p className="eyebrow eyebrow--center">Productos</p>
      <h2 className="section-title section-title--center">Nuestras pastas de chile</h2>

      <div className="products__grid">
        {PRODUCTS.map((p) => (
          <article key={p.name} className="product-card">
            <div className="product-card__photo">
              <SmartImage src={p.image} alt={p.alt} />
            </div>
            <div className="product-card__body">
              <span className="product-card__tag">{p.tag}</span>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
