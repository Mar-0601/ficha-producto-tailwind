import { useState } from 'react'

function ProductInfo() {
  const [colorSeleccionado, setColorSeleccionado] = useState('Negro')

  const colores = [
    { nombre: 'Negro', color: 'bg-black' },
    { nombre: 'Azul', color: 'bg-blue-500' },
    { nombre: 'Blanco', color: 'bg-white' }
  ]

  return (
    <div className="flex flex-col gap-5 text-gray-900">

      {/* NOMBRE Y VALORACIÓN */}
      <div>
        <p className="text-sm uppercase tracking-widest text-blue-600 font-semibold">
          Audio premium
        </p>

        <h2 className="text-4xl font-bold mt-2">
          AURA PRO Wireless
        </h2>

        <div className="flex items-center gap-2 mt-3">
          <span className="text-yellow-500 text-lg">★★★★★</span>
          <span className="text-sm text-gray-500">4.8 (126 opiniones)</span>
        </div>
      </div>

      {/* PRECIO */}
      <p className="text-3xl font-bold">
        199,99 €
      </p>

      {/* DESCRIPCIÓN */}
      <p className="text-gray-600 leading-relaxed">
        Descubre una nueva forma de escuchar música con los AURA PRO Wireless.
        Disfruta de un sonido envolvente, cancelación de ruido y comodidad
        durante todo el día gracias a su diseño ergonómico.
      </p>

      {/* SELECTOR DE COLOR */}
      <div>
        <p className="font-semibold mb-3">
          Color: {colorSeleccionado}
        </p>

        <div className="flex gap-3">
          {colores.map((color) => (
            <button
              key={color.nombre}
              onClick={() => setColorSeleccionado(color.nombre)}
              aria-label={`Seleccionar color ${color.nombre}`}
              className={`w-10 h-10 rounded-full border-2 ${color.color}
                ${colorSeleccionado === color.nombre
                  ? 'border-blue-600 ring-2 ring-blue-200'
                  : 'border-gray-300 hover:border-gray-500'
                }`}
            />
          ))}
        </div>
      </div>

      {/* BOTÓN DE COMPRA */}
      <button className="bg-blue-600 text-white py-4 rounded-full font-semibold hover:bg-blue-700 transition duration-300">
        Añadir al carrito
      </button>

      <p className="text-sm text-gray-500">
        Envío gratuito · Devoluciones en 30 días
      </p>

    </div>
  )
}

export default ProductInfo