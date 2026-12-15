import { useState } from 'react'

function Gallery() {
  const imagenes = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      alt: 'Auriculares AURA PRO'
    },
    {
      id: 2,
      src: 'https://plus.unsplash.com/premium_photo-1679513691641-9aedddc94f96?q=80&w=813&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      alt: 'Auriculares de perfil'
    },
    {
      id: 3,
      src: 'https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?q=80&w=813&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      alt: 'Detalle de los auriculares'
    }
  ]

  const [imagenSeleccionada, setImagenSeleccionada] = useState(imagenes[2])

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