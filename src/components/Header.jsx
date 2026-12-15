import { useState } from 'react'

function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* LOGOTIPO */}
        <h1 className="text-2xl font-bold tracking-widest text-gray-900">
          AURA<span className="text-blue-600">.</span>
        </h1>

        {/* MENÚ PARA ORDENADOR */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-blue-600 transition">Inicio</a>
          <a href="#producto" className="hover:text-blue-600 transition">Productos</a>
          <a href="#contacto" className="hover:text-blue-600 transition">Contacto</a>
        </nav>

        {/* BOTÓN MENÚ MÓVIL */}
        <button
          onClick={() => setMenuAbierto(!menuAbierto)}
          className="md:hidden text-2xl text-gray-800 hover:text-blue-600"
          aria-label="Abrir menú"
        >
          ☰
        </button>
      </div>

      {/* MENÚ DESPLEGABLE MÓVIL */}
      {menuAbierto && (
        <nav className="md:hidden flex flex-col gap-4 px-6 pb-5 text-gray-600">
          <a href="#" className="hover:text-blue-600">Inicio</a>
          <a href="#producto" className="hover:text-blue-600">Productos</a>
          <a href="#contacto" className="hover:text-blue-600">Contacto</a>
        </nav>
      )}
    </header>
  )
}

export default Header