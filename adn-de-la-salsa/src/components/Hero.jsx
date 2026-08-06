import DnaThread from './DnaThread.jsx'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <DnaThread className="hero__dna hero__dna--left" />
      <DnaThread className="hero__dna hero__dna--right" flip />

      <div className="hero__content">
        <p className="hero__eyebrow">Pasta de chile 100% natural</p>
        <h1 className="hero__title">
          Un solo ingrediente. <span>Mil posibilidades.</span>
        </h1>
        <p className="hero__subtitle">
          Chile seco, agua, aceite y sal — nada más. El auténtico sabor del chile
          mexicano, listo para transformar cualquier platillo de tu cocina.
        </p>
        <div className="hero__actions">
          <a href="#productos" className="btn btn--primary">Ver productos</a>
          <a href="#contacto" className="btn btn--ghost">Contáctanos</a>
        </div>
      </div>
    </section>
  )
}
