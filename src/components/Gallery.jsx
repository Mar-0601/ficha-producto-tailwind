import { useState } from 'react'

function Gallery() {
  const imagenes = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900',
      alt: 'Auriculares AURA PRO'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900',
      alt: 'Auriculares de perfil'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=900',
      alt: 'Detalle de los auriculares'
    }
  ]

  const [imagenSeleccionada, setImagenSeleccionada] = useState(imagenes[0])

  return (
    <div className="flex flex-col gap-4">

      {/* IMAGEN PRINCIPAL */}
      <div className="bg-gray-100 rounded-2xl p-6 flex items-center justify-center">
        <img
          src={imagenSeleccionada.src}
          alt={imagenSeleccionada.alt}
          className="w-full h-80 object-contain"
        />
      </div>

      {/* MINIATURAS */}
      <div className="flex gap-4">
        {imagenes.map((imagen) => (
          <button
            key={imagen.id}
            onClick={() => setImagenSeleccionada(imagen)}
            className={`w-24 h-24 rounded-xl overflow-hidden border-2 transition
              ${imagenSeleccionada.id === imagen.id
                ? 'border-blue-600'
                : 'border-gray-200 hover:border-gray-400'
              }`}
          >
            <img
              src={imagen.src}
              alt={imagen.alt}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

    </div>
  )
}

export default Gallery