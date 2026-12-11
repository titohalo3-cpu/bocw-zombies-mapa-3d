import { Component } from 'react'

// Si falla WebGL o no se descarga el chunk del visor, el resto de la app sigue viva.
export default class ErrorVisor extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="visor-cargando" role="alert">
        <p>No se pudo cargar el visor 3D. Los filtros y las guías siguen funcionando.</p>
        <button type="button" className="btn mt-3" onClick={() => location.reload()}>Reintentar</button>
      </div>
    )
  }
}
