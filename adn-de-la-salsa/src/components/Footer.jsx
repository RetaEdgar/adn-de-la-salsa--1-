export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <img src="/logo.png" alt="ADN de la Salsa" className="footer__logo" />
        <p className="footer__tagline">Un solo ingrediente. Mil posibilidades.</p>

        <nav className="footer__links">
          <a href="#nosotros">Nosotros</a>
          <a href="#productos">Productos</a>
          <a href="#usos">Usos</a>
          <a href="#mision-vision">Misión y visión</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <p className="footer__copy">
          © {new Date().getFullYear()} ADN de la Salsa. Proyecto universitario — todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
