function Specs() {
  const especificaciones = [
    { caracteristica: 'Tipo de conexión', valor: 'Bluetooth 5.3' },
    { caracteristica: 'Cancelación de ruido', valor: 'Activa (ANC)' },
    { caracteristica: 'Autonomía', valor: 'Hasta 40 horas' },
    { caracteristica: 'Tiempo de carga', valor: '2 horas' },
    { caracteristica: 'Peso', valor: '250 gramos' },
    { caracteristica: 'Micrófono', valor: 'Integrado' },
    { caracteristica: 'Compatibilidad', valor: 'iOS, Android y PC' }
  ]

  return (
    <section className="bg-white rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Especificaciones técnicas
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <tbody>
            {especificaciones.map((dato, index) => (
              <tr
                key={dato.caracteristica}
                className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
              >
                <th className="py-4 px-4 font-semibold text-gray-700">
                  {dato.caracteristica}
                </th>

                <td className="py-4 px-4 text-gray-600">
                  {dato.valor}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default Specs