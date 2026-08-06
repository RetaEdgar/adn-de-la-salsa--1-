import SmartImage from './SmartImage.jsx'
import { IMAGES } from '../images.js'

export default function About() {
  return (
    <section id="nosotros" className="about">
      <div className="about__visual">
        <div className="about__blob">
          <SmartImage src={IMAGES.molcajete} alt="Salsa de chile recién molida en molcajete" />
        </div>
      </div>

      <div className="about__text">
        <p className="eyebrow">¿Quiénes somos?</p>
        <h2>El sabor del chile, sin complicaciones</h2>
        <p>
          Somos una empresa comprometida con llevar el auténtico sabor del chile a
          cada cocina. Elaboramos pasta de chile con ingredientes simples y de
          calidad: chile seco, agua, aceite y sal, conservando el sabor natural
          para ofrecer un producto práctico, versátil y listo para preparar una
          gran variedad de platillos.
        </p>
        <p>
          Nuestro objetivo es facilitar la cocina diaria sin perder la esencia de
          la gastronomía mexicana.
        </p>
      </div>
    </section>
  )
}
