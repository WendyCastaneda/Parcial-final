import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Empresas = () => {

  const [empresas, setEmpresas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [empresaSeleccionada, setEmpresaSeleccionada] = useState(null);
  const [vacantesEmpresa, setVacantesEmpresa] = useState([]);
  const [postulantes, setPostulantes] = useState([]);

  useEffect(() => {
    obtenerEmpresas();
  }, []);

  const obtenerEmpresas = async () => {
    try {
      const res = await fetch('http://localhost:3000/empresas');
      const data = await res.json();
      setEmpresas(data);
    } catch (error) {
      console.error(error);
    }
  };

  const verEmpresa = async (empresa) => {
    setEmpresaSeleccionada(empresa);
    try {
      const res = await fetch(`http://localhost:3000/vacantes/empresa/${empresa.id_empresa}`);
      const data = await res.json();
      setVacantesEmpresa(data);
    } catch (error) {
      console.error(error);
    }
  };

  const verPostulantes = async (idVacante) => {
    try {
      const res = await fetch(`http://localhost:3000/postulaciones/${idVacante}`);
      const data = await res.json();
      setPostulantes(data);
    } catch (error) {
      console.error(error);
    }
  };

  const empresasFiltradas = empresas.filter((empresa) =>
    empresa.nombre_empresa?.toLowerCase().includes(busqueda.toLowerCase())
  );

  const cerrarModal = () => {
    const modal = document.getElementById('modalEmpresa');
    modal.classList.remove('show');
    modal.style.display = 'none';
    document.body.classList.remove('modal-open');
    document.querySelector('.modal-backdrop')?.remove();
    setEmpresaSeleccionada(null);
  };

  const suspenderEmpresa = async (id_empresa) => {
    if (!window.confirm('Seguro que deseas suspender esta empresa?')) return;
    try {
      const res = await fetch(`http://localhost:3000/empresas/suspender/${id_empresa}`, {
        method: 'PUT'
      });
      if (res.ok) {
        cerrarModal();
        alert('Empresa suspendida');
        obtenerEmpresas();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const activarEmpresa = async (id_empresa) => {
    if (!window.confirm('Seguro que deseas activar esta empresa?')) return;
    try {
      const res = await fetch(`http://localhost:3000/empresas/activar/${id_empresa}`, {
        method: 'PUT'
      });
      if (res.ok) {
        cerrarModal();
        alert('Empresa activada');
        obtenerEmpresas();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const eliminarEmpresa = async (id_empresa) => {
    if (!window.confirm('Seguro que deseas eliminar esta empresa?')) return;
    try {
      const res = await fetch(`http://localhost:3000/empresas/${id_empresa}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        cerrarModal();
        alert('Empresa eliminada');
        obtenerEmpresas();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container-fluid">
      <div className="row">

        {/* SIDEBAR */}
        <div className="col-2 vh-100 p-4 text-white" style={{ background: '#1c164b' }}>
          <h6 className="mb-4">
            <i className="bi bi-person"></i>
            {' '}Panel Administrativo
          </h6>
          <div className="mb-3 px-3 py-2 rounded">
            <a href="/dashboard" className="text-white text-decoration-none">
              <i className="bi bi-speedometer2"></i>{' '}Dashboard
            </a>
          </div>
          <div className="mb-3 px-3 py-2 rounded">
            <a href="/usuarios" className="text-white text-decoration-none">
              <i className="bi bi-people"></i>{' '}Usuarios
            </a>
          </div>
          <a href="/empresas" className="menu-item rounded px-3 py-2 mb-2 text-white d-flex align-items-center gap-2 text-decoration-none">
            <i className="bi bi-building"></i>Empresas
          </a>
          <div className="mt-5 small">
            <a href="/" className="text-white text-decoration-none">Cerrar sesion</a>
          </div>
        </div>

        {/* CONTENIDO */}
        <div className="col-10 p-5">
          <div className="d-flex justify-content-end align-items-center mb-4">
            <i className="bi bi-bell me-3"></i>
            <span className="me-2">Admin</span>
            <img src="https://randomuser.me/api/portraits/men/32.jpg" className="rounded-circle" width="40" alt="admin" />
          </div>

          <h4 className="mb-4">Gestion de Empresas</h4>

          <input className="form-control rounded-pill w-50 mb-4"placeholder="Buscar empresa"value={busqueda}onChange={(e) => setBusqueda(e.target.value)} />

          <table className="table align-middle bg-white">
            <thead>
              <tr>
                <th>ID</th>
                <th>Empresa</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {empresasFiltradas.length > 0 ? (
                empresasFiltradas.map((empresa) => (
                  <tr key={empresa.id_empresa}>
                    <td>{empresa.id_empresa}</td>
                    <td>{empresa.nombre_empresa}</td>
                    <td>
                      <span
                        className={`badge ${empresa.estado === 'suspendida' ? 'bg-danger' : 'bg-success'}`}
                        style={{ width: 'fit-content' }} >
                        {empresa.estado === 'suspendida' ? 'Suspendida' : 'Activa'}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-primary btn-sm"data-bs-toggle="modal"data-bs-target="#modalEmpresa" onClick={() => verEmpresa(empresa)}>
                        Ver detalles
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">No hay empresas</td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="d-flex justify-content-between mt-4">
            <small>Mostrando {empresasFiltradas.length} empresas</small>
          </div>
        </div>
      </div>

      {/* MODAL EMPRESA */}
      <div className="modal fade" id="modalEmpresa" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-4 p-4">
            <div className="d-flex justify-content-between align-items-center">
              <h5>Detalles de Empresa</h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            {empresaSeleccionada && (
              <div className="mt-3">
                <p><strong>Empresa:</strong> {empresaSeleccionada.nombre_empresa}</p>
                <p><strong>Correo:</strong> {empresaSeleccionada.correo_acceso}</p>
                <p><strong>Telefono:</strong> {empresaSeleccionada.telefono}</p>
                <p><strong>Sector:</strong> {empresaSeleccionada.sector}</p>
                <p>
                  <strong>Estado:</strong>{' '}
                  <span className={`badge ${empresaSeleccionada.estado === 'suspendida' ? 'bg-danger' : 'bg-success'}`}>
                    {empresaSeleccionada.estado === 'suspendida' ? 'Suspendida' : 'Activa'}
                  </span>
                </p>
              </div>
            )}

            <div className="mt-3 d-flex gap-2">
              {empresaSeleccionada?.estado === 'suspendida' ? (
                <button className="btn btn-success btn-sm" onClick={() => activarEmpresa(empresaSeleccionada.id_empresa)}>
                  Activar Empresa
                </button>
              ) : (
                <button className="btn btn-warning btn-sm" onClick={() => suspenderEmpresa(empresaSeleccionada.id_empresa)}>
                  Suspender Empresa
                </button>
              )}
              <button className="btn btn-danger btn-sm"onClick={() => eliminarEmpresa(empresaSeleccionada.id_empresa)}>
                Eliminar Empresa
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* MODAL POSTULANTES */}
      <div className="modal fade" id="modalPostulantes" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-4">
            <div className="d-flex justify-content-between align-items-center">
              <h5>Postulantes</h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <ul className="list-group mt-3">
              {postulantes.length > 0 ? (
                postulantes.map((postulante, index) => (
                  <li key={index} className="list-group-item">
                    {postulante.nombre} {postulante.apellido}
                  </li>
                ))
              ) : (
                <li className="list-group-item text-muted">No hay postulantes</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Empresas;
