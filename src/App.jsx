import { lazy, Suspense } from 'react'
import ErrorVisor from './components/ui/ErrorVisor.jsx'
import MapSelector from './components/ui/MapSelector.jsx'
import FilterSidebar from './components/ui/FilterSidebar.jsx'
import GuidePanel from './components/ui/GuidePanel.jsx'
import PoiCard from './components/ui/PoiCard.jsx'
import MobileTabs from './components/ui/MobileTabs.jsx'
import VisorMarco from './components/ui/VisorMarco.jsx'
import LoadoutsVentana from './components/ui/LoadoutsVentana.jsx'

// three.js pesa: se carga en su propio chunk después de pintar la interfaz
const MapScene = lazy(() => import('./components/scene/MapScene.jsx'))

export default function App() {
  return (
    <div className="app">
      <MapSelector />
      <main className="app-cuerpo">
        <FilterSidebar />
        <section className="app-visor" id="visor" aria-label="Visor 3D del mapa">
          {/* .app-escena: contenedor absoluto que MapScene debe rellenar al 100 % */}
          <div className="app-escena" id="escena">
            <ErrorVisor>
              <Suspense fallback={<div className="visor-cargando" role="status">Cargando mapa 3D…</div>}>
              <MapScene />
            </Suspense>
            </ErrorVisor>
          </div>
          <VisorMarco />
          <PoiCard />
        </section>
        <GuidePanel />
      </main>
      <MobileTabs />
      <LoadoutsVentana />
    </div>
  )
}
