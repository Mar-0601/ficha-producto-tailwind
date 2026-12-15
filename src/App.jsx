import Header from './components/Header'
import Gallery from './components/Gallery'
import ProductInfo from './components/ProductInfo'
import Specs from './components/Specs'
import Reviews from './components/Reviews'

function App() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-950 px-4 py-10 sm:px-6 lg:px-10">

        <div className="max-w-7xl mx-auto">

          {/* PRODUCTO */}
          <section
            id="producto"
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start"
          >
            <Gallery />

            <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl">
              <ProductInfo />
            </div>
          </section>

          {/* ESPECIFICACIONES */}
          <section className="mt-16">
            <Specs />
          </section>

          {/* OPINIONES */}
          <section className="mt-16">
            <Reviews />
          </section>

        </div>

      </main>
    </>
  )
}

export default App