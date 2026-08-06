import { IconPin } from './Icons.jsx'

export default function Contact() {
  return (
    <section id="contacto" className="contact">
      <div className="contact__info">
        <p className="eyebrow">Contacto</p>
        <h2>Encuéntranos</h2>
        <p className="contact__address">
          <IconPin className="contact__pin" />
          Carretera Durango–Mezquital, a la altura del entronque con el
          Libramiento San Ignacio, Durango, México.
        </p>

        <form
          className="contact__form"
          onSubmit={(e) => {
            e.preventDefault()
            alert('¡Gracias por tu mensaje! Te contactaremos pronto.')
            e.target.reset()
          }}
        >
          <label>
            Nombre
            <input type="text" name="nombre" required placeholder="Tu nombre" />
          </label>
          <label>
            Correo
            <input type="email" name="correo" required placeholder="tucorreo@ejemplo.com" />
          </label>
          <label>
            Mensaje
            <textarea name="mensaje" required rows={4} placeholder="Cuéntanos qué necesitas" />
          </label>
          <button type="submit" className="btn btn--primary">Enviar mensaje</button>
        </form>
      </div>

      <div className="contact__map" role="img" aria-label="Ubicación aproximada del negocio en Durango">
        <iframe
          title="Ubicación ADN de la Salsa"
          src="https://www.google.com/maps?q=Durango-Mezquital,Durango,Mexico&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}
