import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import logo from "../multimedia/logo2.png";

const API_BASE = 'http://localhost:3000/api/ofertas';

const MisOfertas = () => {

  const [ofertas, setOfertas] = useState([]);
  const [filtroEstado, setFiltroEstado] = useState('todas');
  const [filtroCategoria, setFiltroCategoria] = useState('Todas');
  const [filtroFecha, setFiltroFecha] = useState('reciente');
  const [ofertaSeleccionada, setOfertaSeleccionada] = useState(null);
  const [accionModal, setAccionModal] = useState('');

  const empresa = JSON.parse(localStorage.getItem('usuario') || '{}');
  const id_empresa = empresa?.empresa?.id_empresa || empresa?.id_empresa;

  useEffect(() => {
    obtenerOfertas();
  }, []);

  const obtenerOfertas = async () => {
    try {
      const res = await fetch(`${API_BASE}/empresa/${id_empresa}`);
      const data = await res.json();
      setOfertas(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
    }
  };

  const abrirModalAccion = (oferta, accion) => {
    setOfertaSeleccionada(oferta);
    setAccionModal(accion);
  };

  const confirmarToggle = async () => {
    if (!ofertaSeleccionada) return;
    const nuevoEstado = ofertaSeleccionada.estado === 'Activa' ? 'Finalizada' : 'Activa';
    try {
      await fetch(`${API_BASE}/${ofertaSeleccionada.id}/estado`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: nuevoEstado })
      });
      obtenerOfertas();
    } catch (error) {
      console.error(error);
    }
  };

  const confirmarEliminar = async () => {
    if (!ofertaSeleccionada) return;
    try {
      await fetch(`${API_BASE}/${ofertaSeleccionada.id}`, { method: 'DELETE' });
      obtenerOfertas();
    } catch (error) {
      console.error(error);
    }
  };

  const ofertasFiltradas = ofertas
    .filter(o => filtroEstado === 'todas' || o.estado?.toLowerCase() === filtroEstado)
    .filter(o => filtroCategoria === 'Todas' || o.titulo_oferta?.toLowerCase().includes(filtroCategoria.toLowerCase()))
    .sort((a, b) => filtroFecha === 'reciente' ? b.id - a.id : a.id - b.id);

  return (
    <div>
      <style>{`
        .navbar { background-color: #5b5f97 !important; }
        .filter-active { background-color: #A3A8D3 !important; border-color: #5b5f97 !important; font-weight: bold; }
        .oferta-finalizada { opacity: 0.8; }
      `}</style>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg">
        <div className="container">
         <img src={logo} id="Logo" style={{   width: "200px",height: "70px", objectFit: "contain"}}alt="Logo"/>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <div className="navbar-nav">
              <Link className="nav-link text-white mx-3" to="/paquetes-empresariales">Inicio</Link>
              <div className="nav-item dropdown mx-3">
                <a className="nav-link text-white dropdown-toggle" href="#" data-bs-toggle="dropdown">Reclutamiento</a>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/dashboard-empresa/publicar-oferta">Publicar oferta</Link></li>
                  <li><Link className="dropdown-item" to="/dashboard-empresa/mis-ofertas">Gestionar ofertas</Link></li>
                </ul>
              </div>
            </div>
            <div className="dropdown">
              <button className="btn rounded-pill px-3 py-2 d-flex align-items-center gap-2 dropdown-toggle"
                style={{ backgroundColor: '#a3a8d3' }} data-bs-toggle="dropdown">
                <i className="bi bi-bell"></i>
                <div style={{ width: '1px', height: '20px', background: '#444' }}></div>
                <span className="fw-semibold">{empresa?.empresa?.nombre_empresa || empresa?.nombre_empresa || 'Empresa'}</span>
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><Link className="dropdown-item" to="/">Cerrar sesion</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      {/* TABS */}
      <div className="container mt-4 border border-dark rounded p-3" style={{ backgroundColor: '#ECECFA' }}>
        <div className="d-flex justify-content-between text-center">
          <button className="btn rounded-pill px-4 fw-bold filter-active">Mis ofertas</button>
          <Link to="/dashboard-empresa/publicar-oferta" className="btn fw-bold">Publicar oferta</Link>
          <Link to="/buscar-cv" className="btn fw-bold">Buscar CV</Link>
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="container mt-4">
        <div className="row">

          {/* FILTROS */}
          <div className="col-12 col-md-3 mb-3 d-flex flex-column gap-3">

            {/* Fecha */}
            <div className="dropdown">
              <button className="btn w-100 d-flex justify-content-between align-items-center rounded-pill border"
                style={{ backgroundColor: '#ECECFA' }} data-bs-toggle="dropdown">
                Fecha <i className="bi bi-chevron-down"></i>
              </button>
              <ul className="dropdown-menu w-100">
                <li><a className="dropdown-item" href="#" onClick={() => setFiltroFecha('reciente')}>Mas reciente</a></li>
                <li><a className="dropdown-item" href="#" onClick={() => setFiltroFecha('antiguo')}>Mas antiguo</a></li>
              </ul>
            </div>

            {/* Categoria */}
            <div className="dropdown">
              <button className="btn w-100 d-flex justify-content-between align-items-center rounded-pill border"
                style={{ backgroundColor: '#ECECFA' }} data-bs-toggle="dropdown">
                Categoria <i className="bi bi-chevron-down"></i>
              </button>
              <ul className="dropdown-menu w-100">
                {['Todas', 'Administracion', 'Contabilidad', 'Diseno', 'Tecnologia', 'Ventas', 'Recursos Humanos', 'Operaciones', 'Marketing'].map(cat => (
                  <li key={cat}><a className="dropdown-item" href="#" onClick={() => setFiltroCategoria(cat)}>{cat}</a></li>
                ))}
              </ul>
            </div>

            {/* Estado */}
            <div className="dropdown">
              <button className="btn w-100 d-flex justify-content-between align-items-center rounded-pill border"
                style={{ backgroundColor: '#ECECFA' }} data-bs-toggle="dropdown">
                Estado <i className="bi bi-chevron-down"></i>
              </button>
              <ul className="dropdown-menu w-100">
                <li><a className="dropdown-item" href="#" onClick={() => setFiltroEstado('todas')}>Todas</a></li>
                <li><a className="dropdown-item" href="#" onClick={() => setFiltroEstado('activa')}>Activa</a></li>
                <li><a className="dropdown-item" href="#" onClick={() => setFiltroEstado('finalizada')}>Finalizada</a></li>
              </ul>
            </div>

          </div>

          {/* LISTA DE OFERTAS */}
          <div className="col-12 col-md-9">
            {ofertasFiltradas.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-inbox fs-1 text-muted"></i>
                <p className="text-muted mt-2">No hay ofertas que coincidan con los filtros seleccionados.</p>
              </div>
            ) : (
              ofertasFiltradas.map(oferta => (
                <div key={oferta.id} className={`card mb-3 rounded-4 p-3 ${oferta.estado === 'Finalizada' ? 'oferta-finalizada' : ''}`}>
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="fw-bold mb-1">{oferta.titulo} {oferta.complemento && `- ${oferta.complemento}`}</h5>
                      <small className="text-muted">{oferta.jornada} · {oferta.salario}</small>
                      <div className="mt-2">
                        <span className={`badge rounded-pill ${oferta.estado === 'Activa' ? 'bg-success' : 'bg-secondary'}`}>
                          {oferta.estado}
                        </span>
                      </div>
                    </div>
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm border rounded-pill"
                        data-bs-toggle="modal"
                        data-bs-target={oferta.estado === 'Activa' ? '#modalFinalizar' : '#modalActivar'}
                        onClick={() => abrirModalAccion(oferta, oferta.estado === 'Activa' ? 'finalizar' : 'activar')}
                      >
                        {oferta.estado === 'Activa' ? 'Finalizar' : 'Activar'}
                      </button>
                      <button className="btn btn-sm border rounded-pill"
                        data-bs-toggle="modal" data-bs-target="#modalEliminar"
                        onClick={() => abrirModalAccion(oferta, 'eliminar')}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </div>

      {/* MODAL ACTIVAR */}
      <div className="modal fade" id="modalActivar" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content text-center p-4 rounded-4">
            <h5 className="fw-bold">Activar oferta</h5>
            <p className="mt-2">Deseas volver a activar esta oferta? Sera visible nuevamente para los candidatos.</p>
            <div className="d-flex justify-content-center gap-2 mt-3">
              <button className="btn border rounded-pill px-3" data-bs-dismiss="modal">Cancelar</button>
              <button className="btn rounded-pill px-3 text-white" style={{ backgroundColor: '#5B5F97' }}
                data-bs-dismiss="modal" onClick={confirmarToggle}>Activar</button>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL FINALIZAR */}
      <div className="modal fade" id="modalFinalizar" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content text-center p-4 rounded-4">
            <h5 className="fw-bold">Finalizar oferta</h5>
            <p className="mt-2">Deseas finalizar esta oferta? Dejara de mostrarse a los candidatos.</p>
            <div className="d-flex justify-content-center gap-2 mt-3">
              <button className="btn border rounded-pill px-3" data-bs-dismiss="modal">Cancelar</button>
              <button className="btn rounded-pill px-3 text-white" style={{ backgroundColor: '#5B5F97' }}
                data-bs-dismiss="modal" onClick={confirmarToggle}>Finalizar</button>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL ELIMINAR */}
      <div className="modal fade" id="modalEliminar" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content text-center p-4 rounded-4">
            <h5 className="fw-bold text-danger">Eliminar oferta</h5>
            <p className="mt-2">Estas seguro de que deseas eliminar esta oferta? Esta accion no se puede deshacer.</p>
            <div className="d-flex justify-content-center gap-2 mt-3">
              <button className="btn border rounded-pill px-3" data-bs-dismiss="modal">Cancelar</button>
              <button className="btn rounded-pill px-3 text-white bg-danger"
                data-bs-dismiss="modal" onClick={confirmarEliminar}>Eliminar</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default MisOfertas;