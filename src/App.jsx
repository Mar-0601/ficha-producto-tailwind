import Header from './components/Header'
import Gallery from './components/Gallery'
import ProductInfo from './components/ProductInfo'
import Specs from './components/Specs'
import Reviews from './components/Reviews'

function App() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-950 p-6 md:p-10">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <Gallery />

            <div className="bg-white rounded-2xl p-8">
              <ProductInfo />
            </div>
          </div>

          <div className="mt-12">
            <Specs />
          </div>

          <div className="mt-12">
            <Reviews />
          </div>

        </div>
      </main>
    </>
  )
}

export default App