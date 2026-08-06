import { useState } from 'react'

// Las fotos vienen de Wikimedia Commons (uso libre / CC). Si alguna imagen no
// carga (sin conexión, enlace caído), mostramos un degradado de marca en su
// lugar en vez de un ícono roto.
export default function SmartImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <div className={`smart-image smart-image--fallback ${className}`} role="img" aria-label={alt} />
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`smart-image ${className}`}
      onError={() => setFailed(true)}
    />
  )
}
