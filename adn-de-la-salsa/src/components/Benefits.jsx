import { IconChile, IconLeaf, IconFlame, IconClock, IconShieldCheck } from './Icons.jsx'

const BENEFITS = [
  {
    title: 'Sabor auténtico',
    desc: 'Hecha con chiles de calidad que conservan todo su sabor y color natural.',
    Icon: IconChile,
  },
  {
    title: 'Ingredientes limpios',
    desc: 'Sin conservadores, sin especias añadidas, sin complicaciones.',
    Icon: IconLeaf,
  },
  {
    title: 'Versatilidad total',
    desc: 'Ideal para guisos, salsas, adobos, marinados y mucho más.',
    Icon: IconFlame,
  },
  {
    title: 'Ahorra tiempo',
    desc: 'Lista para usar. Solo agrega y cocina.',
    Icon: IconClock,
  },
  {
    title: 'Mayor conservación',
    desc: 'El envasado mantiene su frescura y sabor por más tiempo.',
    Icon: IconShieldCheck,
  },
]

export default function Benefits() {
  return (
    <section className="benefits">
      <div className="benefits__inner">
        <p className="eyebrow eyebrow--light">Beneficios que se sienten</p>
        <h2 className="section-title section-title--light">
          Menos esfuerzo, <span>más sabor</span>
        </h2>

        <ul className="benefits__list">
          {BENEFITS.map(({ title, desc, Icon }) => (
            <li key={title} className="benefits__item">
              <span className="benefits__icon" aria-hidden="true">
                <Icon />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="benefits__footer">Tu ingrediente secreto para recetas increíbles.</p>
      </div>
    </section>
  )
}
