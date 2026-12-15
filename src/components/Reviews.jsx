function Reviews() {
  const opiniones = [
    {
      id: 1,
      nombre: 'Laura Martínez',
      estrellas: 5,
      comentario: 'Una calidad de sonido increíble. La cancelación de ruido funciona perfectamente y son muy cómodos.'
    },
    {
      id: 2,
      nombre: 'Carlos Gómez',
      estrellas: 4,
      comentario: 'Muy buena autonomía y diseño elegante. Los utilizo todos los días para trabajar y escuchar música.'
    },
    {
      id: 3,
      nombre: 'Ana Rodríguez',
      estrellas: 5,
      comentario: 'Me encanta la calidad de los materiales y lo bien que se adaptan. Una compra totalmente recomendable.'
    }
  ]

  return (
    <section className="bg-white rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">
        Opiniones de nuestros clientes
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {opiniones.map((opinion) => (
          <article
            key={opinion.id}
            className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-lg transition duration-300"
          >
            <div className="text-yellow-500 mb-3">
              {'★'.repeat(opinion.estrellas)}
              {'☆'.repeat(5 - opinion.estrellas)}
            </div>

            <p className="text-gray-600 leading-relaxed mb-5">
              "{opinion.comentario}"
            </p>

            <h3 className="font-bold text-gray-900">
              {opinion.nombre}
            </h3>

            <p className="text-xs text-gray-400 mt-1">
              Compra verificada
            </p>
          </article>
        ))}

      </div>
    </section>
  )
}

export default Reviews