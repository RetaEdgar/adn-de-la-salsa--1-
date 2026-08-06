import SmartImage from './SmartImage.jsx'
import { IMAGES } from '../images.js'

const USES = [
  { name: 'Tacos y carnitas', image: IMAGES.tacos, alt: 'Tacos al pastor' },
  { name: 'Guisos y caldos', image: IMAGES.guisos, alt: 'Mole de olla, guiso mexicano' },
  { name: 'Adobos y marinados', image: IMAGES.adobos, alt: 'Carne marinada en adobo de chile' },
  { name: 'Salsas y enchiladas', image: IMAGES.enchiladas, alt: 'Enchiladas rojas con arroz y frijoles' },
  { name: 'Arroces y frijoles', image: IMAGES.arrozFrijoles, alt: 'Frijoles de la olla' },
  { name: 'Pastas y salteados', image: IMAGES.pastas, alt: 'Pasta salteada con salsa' },
]

export default function Uses() {
  return (
    <section id="usos" className="uses">
      <p className="eyebrow eyebrow--center">Una pasta, infinitas recetas</p>
      <h2 className="section-title section-title--center">Úsala en todo lo que imagines</h2>

      <div className="uses__grid">
        {USES.map((u) => (
          <div key={u.name} className="uses__card">
            <div className="uses__photo">
              <SmartImage src={u.image} alt={u.alt} />
            </div>
            <span>{u.name}</span>
          </div>
        ))}
      </div>

      <p className="uses__tagline">
        Dale tu toque, <span>hazla única.</span> Nuestra pasta es la base perfecta
        para que cada receta tenga tu estilo y tu sazón.
      </p>
    </section>
  )
}
