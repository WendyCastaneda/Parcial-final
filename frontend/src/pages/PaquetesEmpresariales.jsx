import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import logo from "../multimedia/logo2.png";

const PaquetesEmpresariales = () => {

  const empresa = JSON.parse(localStorage.getItem('usuario') || '{}');
  const nombreEmpresa = empresa?.empresa?.nombre_empresa || empresa?.nombre_empresa || 'Empresa';
  const id_empresa = empresa?.empresa?.id_empresa || empresa?.id_empresa;

  const [planActivo, setPlanActivo] = useState(null);
  const [planSeleccionado, setPlanSeleccionado] = useState('');
  const [mensajeError, setMensajeError] = useState('');

  useEffect(() => {
    obtenerPlanActivo();
  }, []);

  const obtenerPlanActivo = async () => {
    try {
      const res = await fetch(`http://localhost:3000/planes/activo/${id_empresa}`);
      const data = await res.json();
      setPlanActivo(data);
    } catch (error) {
      console.error(error);
    }
  };

  const seleccionarPlan = async (nombre, precio) => {
    if (planActivo) {
      setMensajeError(`Ya cuentas con el plan "${planActivo.nombre}" activo.`);
      const modal = new window.bootstrap.Modal(document.getElementById('modalError'));
      modal.show();
      return;
    }
    setPlanSeleccionado(nombre);
    try {
      const res = await fetch('http://localhost:3000/planes/registrar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, precio, id_empresa })
      });
      const data = await res.json();
      if (res.ok) {
        setPlanActivo(data);
        const modal = new window.bootstrap.Modal(document.getElementById('modalPlan'));
        modal.show();
      } else {
        setMensajeError(data.mensaje || 'Error al contratar plan');
        const modal = new window.bootstrap.Modal(document.getElementById('modalError'));
        modal.show();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <style>{`
        .navbar { background-color: #5b5f97 !important; }
        .navbar-nav { position: relative !important; }
        .navbar .dropdown-menu { z-index: 9999 !important; position: absolute !important; }
        .resumen-card { background-color: white; border: 1px solid #ddd; border-radius: 20px; padding: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.02); }
        .plan-card { border-radius: 40px !important; padding: 25px; min-height: 480px; background: white; border: none; }
        .borde-basico { border: 15px solid #a3a8d3 !important; }
        .borde-popular { border: 15px solid #5B2583 !important; }
        .borde-premium { border: 15px solid #a3a8d3 !important; }
        .price-text { color: #d9534f; font-weight: bold; font-size: 1.3rem; margin-top: 5px; }
        .check-icon { color: #28a745; margin-right: 10px; font-size: 1.1rem; }
        .plan-card ul li { margin-bottom: 8px; font-size: 0.9rem; line-height: 1.2; }
        .plan-desactivado { opacity: 0.5; pointer-events: none; }
      `}</style>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <img src={logo}id="Logo"style={{  width: "200px", height: "70px", objectFit: "contain"}}alt="Logo"/>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <div className="navbar-nav">
              <Link className="nav-link text-white mx-3" to="/paquetes-empresariales">Inicio</Link>
              <div className="nav-item dropdown mx-3">
                <a className="nav-link text-white dropdown-toggle" href="#" data-bs-toggle="dropdown">Mi empresa</a>
                <ul className="dropdown-menu" style={{ zIndex: 9999, position: 'absolute' }}>
                  <li><Link className="dropdown-item" to="/datos-empresa">Editar datos</Link></li>
                </ul>
              </div>
              <div className="nav-item dropdown mx-3">
                <a className="nav-link text-white dropdown-toggle" href="#" data-bs-toggle="dropdown">Reclutamiento</a>
                <ul className="dropdown-menu" style={{ zIndex: 9999, position: 'absolute' }}>
                  <li><Link className="dropdown-item" to="/publicar-oferta">Publicar oferta</Link></li>
                  <li><Link className="dropdown-item" to="/mis-ofertas">Gestionar ofertas</Link></li>
                </ul>
              </div>
            </div>
            <div className="dropdown">
              <button className="btn rounded-pill px-3 py-2 d-flex align-items-center gap-2 dropdown-toggle"
                style={{ backgroundColor: '#a3a8d3' }} data-bs-toggle="dropdown">
                <i className="bi bi-bell"></i>
                <div style={{ width: '1px', height: '20px', background: '#444' }}></div>
                <span className="fw-semibold">{nombreEmpresa}</span>
              </button>
              <ul className="dropdown-menu dropdown-menu-end" style={{ zIndex: 9999 }}>
                <li><Link className="dropdown-item" to="/">Cerrar sesion</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mt-5">

        {/* PLAN ACTIVO BANNER */}
        {planActivo && (
          <div className="alert d-flex align-items-center gap-3 mb-4 rounded-4"
            style={{ backgroundColor: '#ede8f4', border: '2px solid #5B2583' }}>
            <i className="bi bi-patch-check-fill fs-3" style={{ color: '#5B2583' }}></i>
            <div>
              <strong>Plan activo: {planActivo.nombre}</strong>
              <p className="mb-0 small text-muted">Precio: ${planActivo.precio} — Contratado el {new Date(planActivo.fecha_creacion).toLocaleDateString()}</p>
            </div>
          </div>
        )}

        {/* PLANES */}
        <div className="row g-4 justify-content-center">

          {/* BASICO */}
          <div className="col-md-4">
            <div className={`card plan-card borde-basico shadow-sm ${planActivo && planActivo.nombre !== 'Basico' ? 'plan-desactivado' : ''}`}>
              <div className="card-body text-center">
                <h3 className="fw-bold mb-1">Basico</h3>
                {planActivo?.nombre === 'Basico' && <span className="badge bg-success mb-2">Plan actual</span>}
                <p className="small text-muted mb-0">desde</p>
                <p className="price-text">$35.99 + IVA</p>
                <ul className="list-unstyled text-start mt-4 small">
                  <li><i className="bi bi-check-square-fill check-icon"></i>Publicacion durante 60 dias naturales</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Acceso a datos de contacto</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Confidencialidad de los datos</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Oferta de empleo visible en resultados</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Soporte basico por correo</li>
                </ul>
                <button type="button" className="btn btn-dark mt-3"
                  disabled={!!planActivo}
                  onClick={() => seleccionarPlan('Basico', 35.99)}>
                  {planActivo?.nombre === 'Basico' ? 'Plan actual' : 'Seleccionar plan'}
                </button>
              </div>
            </div>
          </div>

          {/* POPULAR */}
          <div className="col-md-4">
            <div className={`card plan-card borde-popular shadow-sm ${planActivo && planActivo.nombre !== 'Popular' ? 'plan-desactivado' : ''}`}>
              <div className="card-body text-center">
                <h3 className="fw-bold mb-1">Popular</h3>
                {planActivo?.nombre === 'Popular' && <span className="badge bg-success mb-2">Plan actual</span>}
                <p className="small text-muted mb-0">desde</p>
                <p className="price-text">$45.99 + IVA</p>
                <ul className="list-unstyled text-start mt-4 small">
                  <li><i className="bi bi-check-square-fill check-icon"></i>Publicacion durante 60 dias naturales</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Acceso ilimitado a datos de contacto</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Aumento de +20% de inscripciones</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Visibilidad de empleo destacada</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Confidencialidad de los datos</li>
                </ul>
                <button type="button" className="btn btn-dark mt-3"
                  disabled={!!planActivo}
                  onClick={() => seleccionarPlan('Popular', 45.99)}>
                  {planActivo?.nombre === 'Popular' ? 'Plan actual' : 'Seleccionar plan'}
                </button>
              </div>
            </div>
          </div>

          {/* PREMIUM */}
          <div className="col-md-4">
            <div className={`card plan-card borde-premium shadow-sm ${planActivo && planActivo.nombre !== 'Premium' ? 'plan-desactivado' : ''}`}>
              <div className="card-body text-center">
                <h3 className="fw-bold mb-1">Premium</h3>
                {planActivo?.nombre === 'Premium' && <span className="badge bg-success mb-2">Plan actual</span>}
                <p className="small text-muted mb-0">desde</p>
                <p className="price-text">$52.99 + IVA</p>
                <ul className="list-unstyled text-start mt-4 small">
                  <li><i className="bi bi-check-square-fill check-icon"></i>Publicacion durante 60 dias naturales</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Acceso ilimitado a datos de contacto</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Aumento de +40% de inscripciones</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Posicion prioritaria en resultados</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Etiqueta de empleo destacado</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Busqueda urgente de candidatos</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Acceso extra a 25 CVs de la base</li>
                  <li><i className="bi bi-check-square-fill check-icon"></i>Recomendacion automatica</li>
                </ul>
                <button type="button" className="btn btn-dark mt-3"
                  disabled={!!planActivo}
                  onClick={() => seleccionarPlan('Premium', 52.99)}>
                  {planActivo?.nombre === 'Premium' ? 'Plan actual' : 'Seleccionar plan'}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* MODAL EXITO */}
      <div className="modal fade" id="modalPlan" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content text-center p-4 rounded-4">
            <h4 className="fw-bold">Plan contratado!</h4>
            <p className="mt-2">Has contratado el plan <strong>{planSeleccionado}</strong> correctamente.</p>
            <p className="text-muted">Puedes ver tu plan en la seccion de pagos e informes.</p>
            <button className="btn mt-3 rounded-pill px-4 text-white"
              style={{ backgroundColor: '#5B5F97' }}
              data-bs-dismiss="modal">
              Aceptar
            </button>
          </div>
        </div>
      </div>

      {/* MODAL ERROR */}
      <div className="modal fade" id="modalError" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content text-center p-4 rounded-4">
            <h4 className="fw-bold text-danger">No es posible</h4>
            <p className="mt-2">{mensajeError}</p>
            <button className="btn mt-3 rounded-pill px-4 text-white"
              style={{ backgroundColor: '#5B5F97' }}
              data-bs-dismiss="modal">
              Entendido
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default PaquetesEmpresariales;
