import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import logo from "../multimedia/logo2.png";


const DatosEmpresa = () => {

  const usuarioStorage = JSON.parse(localStorage.getItem('usuario') || '{}');
  const datosEmpresa = usuarioStorage?.empresa || usuarioStorage;
  const nombreEmpresa = datosEmpresa?.nombre_empresa || 'Empresa';

  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState({
    nombre_empresa: datosEmpresa?.nombre_empresa || '',
    nit: datosEmpresa?.nit || '',
    correo_acceso: datosEmpresa?.correo_acceso || '',
    nombre_contacto: datosEmpresa?.nombre_contacto || '',
    telefono: datosEmpresa?.telefono || '',
    razon_social: datosEmpresa?.razon_social || '',
    pais: datosEmpresa?.pais || '',
    departamento: datosEmpresa?.departamento || '',
    ciudad: datosEmpresa?.ciudad || '',
    sector: datosEmpresa?.sector || '',
    num_trabajadores: datosEmpresa?.num_trabajadores || '',
    num_vacantes_anuales: datosEmpresa?.num_vacantes_anuales || '',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleGuardar = async () => {
    try {
      const res = await fetch(`http://localhost:3000/empresas/${datosEmpresa?.id_empresa}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, contrasena: datosEmpresa?.contrasena || '' })
      });
      const data = await res.json();
      if (res.ok) {
        const nuevoStorage = { ...usuarioStorage, empresa: { ...datosEmpresa, ...form } };
        localStorage.setItem('usuario', JSON.stringify(nuevoStorage));
        setSuccess('Datos guardados correctamente.');
        setError('');
        setEditando(false);
      } else {
        setError(data.error || 'Error al guardar.');
      }
    } catch (err) {
      setError('Error del servidor.');
    }
  };

  return (
    <div style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "#5b5f97" }}>
        <div className="container">
          <img src={logo} id="Logo" style={{ width: "200px", height: "70px", objectFit: "contain"}}alt="Logo"/>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <div className="navbar-nav">
              <Link className="nav-link text-white mx-4" to="/paquetes-empresariales">Empresarial</Link>
              <Link className="nav-link text-white mx-3" to="/paquetes-empresariales">Inicio</Link>
               <div className="nav-item dropdown mx-3">
                  <a className="nav-link text-white dropdown-toggle" href="#" data-bs-toggle="dropdown">Reclutamiento</a>
                  <ul className="dropdown-menu">
                   <li><Link className="dropdown-item" to="/publicar-oferta">Publicar oferta</Link></li>
                   <li><Link className="dropdown-item" to="/mis-ofertas">Gestionar ofertas</Link></li>
                  </ul>
                </div>
              <div className="dropdown ms-3">
                <button className="btn rounded-pill px-3 py-2 d-flex align-items-center gap-2 dropdown-toggle"
                  style={{ backgroundColor: "#a3a8d3" }} data-bs-toggle="dropdown">
                  <i className="bi bi-bell"></i>
                  <span className="badge rounded-pill me-2" style={{ backgroundColor: "#4b0f6a" }}>2</span>
                  <div style={{ width: "1px", height: "20px", background: "#444" }}></div>
                  <span className="fw-semibold">{nombreEmpresa}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><Link className="dropdown-item" to="/">Cerrar sesion</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* CONTENIDO */}
      <div className="container mt-4">

        <h5 className="fw-bold mb-3">Datos de empresa</h5>

        {!editando ? (
          <div className="position-relative border border-dark rounded-4 p-4 bg-white">
            <button className="position-absolute top-0 end-0 mt-3 me-3 btn btn-link text-decoration-none"onClick={() => setEditando(true)} >
              <i className="bi bi-pencil-fill text-warning"></i> Editar
            </button>
            <div className="row">
              <div className="col-md-4 border-end border-dark">
                <p className="fw-bold">Nombre fiscal de la empresa</p>
                <p className="fw-bold">NIT</p>
                <p className="fw-bold">Correo electronico de contacto</p>
                <p className="fw-bold">Nombres y apellidos</p>
                <p className="fw-bold">Telefono de contacto</p>
                <p className="fw-bold">Sector</p>
                <p className="fw-bold">Departamento</p>
                <p className="fw-bold">Ciudad</p>
              </div>
              <div className="col-md-8">
                <p>{form.nombre_empresa || '-'}</p>
                <p>{form.nit || '-'}</p>
                <p>{form.correo_acceso || '-'}</p>
                <p>{form.nombre_contacto || '-'}</p>
                <p>{form.telefono || '-'}</p>
                <p>{form.sector || '-'}</p>
                <p>{form.departamento || '-'}</p>
                <p>{form.ciudad || '-'}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="border border-dark rounded-4 p-4 bg-white">
            <h6 className="fw-bold mb-3">Editar datos</h6>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-bold">Nombre de la empresa</label>
                <input type="text" id="nombre_empresa" className="form-control" value={form.nombre_empresa} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">NIT</label>
                <input type="text" id="nit" className="form-control" value={form.nit} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Correo electronico</label>
                <input type="email" id="correo_acceso" className="form-control" value={form.correo_acceso} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Nombres y apellidos</label>
                <input type="text" id="nombre_contacto" className="form-control" value={form.nombre_contacto} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Telefono</label>
                <input type="text" id="telefono" className="form-control" value={form.telefono} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Sector</label>
                <input type="text" id="sector" className="form-control" value={form.sector} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Departamento</label>
                <input type="text" id="departamento" className="form-control" value={form.departamento} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">Ciudad</label>
                <input type="text" id="ciudad" className="form-control" value={form.ciudad} onChange={handleChange} />
              </div>
            </div>
            {error && <div className="alert alert-danger mt-3 rounded-pill text-center">{error}</div>}
            {success && <div className="alert alert-success mt-3 rounded-pill text-center">{success}</div>}
            <div className="d-flex gap-2 mt-4">
              <button className="btn btn-secondary rounded-pill px-4" onClick={() => setEditando(false)}>Cancelar</button>
              <button className="btn text-white rounded-pill px-4" style={{ backgroundColor: '#5b5f97' }} onClick={handleGuardar}>Guardar cambios</button>
            </div>
          </div>
        )}

        {success && !editando && (
          <div className="alert alert-success rounded-pill text-center mt-3">{success}</div>
        )}

      </div>
    </div>
  );
};

export default DatosEmpresa;
