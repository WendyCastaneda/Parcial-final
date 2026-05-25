import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../usuario.css';
import logo from "../multimedia/logoUsuarios.png";

const LoginAdmin = ({ onVolver }) => {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3000/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, contrasena: password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('admin', JSON.stringify(data));
        window.location.href = '/dashboard';
      } else {
        setError(data.message || 'Credenciales incorrectas');
      }
    } catch (error) {
      console.error(error);
      setError('Error del servidor');
    }
  };

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center text-white w-100"style={{ background: 'linear-gradient(180deg,#2d2f7f,#140c2e)' }}>
      <div className="text-center" style={{ width: '320px' }}>

        <h2 className="mb-5 fw-semibold">Inicio de sesion</h2>

        <form onSubmit={handleLogin}>

          <div className="input-group mb-3">
            <span className="input-group-text bg-transparent text-white border-white rounded-start-pill">
              <i className="bi bi-person"></i>
            </span>
            <input type="text"className="form-control bg-transparent text-white border-white rounded-end-pill"placeholder="Usuario"value={username}onChange={(e) => setUsername(e.target.value)}required />
          </div>

          <div className="input-group mb-3">
            <span className="input-group-text bg-transparent text-white border-white rounded-start-pill">
              <i className="bi bi-key"></i>
            </span>
            <input
              type="password"className="form-control bg-transparent text-white border-white rounded-end-pill"placeholder="Contrasena"value={password} onChange={(e) => setPassword(e.target.value)}required/>
          </div>

          {error && (
            <div className="alert alert-danger py-2">{error}</div>
          )}

          <div className="mb-4">
            <a href="#" className="text-decoration-none text-light small">
              Olvidaste tu contrasena?
            </a>
          </div>

          <button
            type="submit"className="btn rounded-pill px-4" style={{ background: '#7c6cff', color: 'white' }} >
            Ingresar
          </button>

        </form>

        <div className="mt-4">
          <button onClick={onVolver} className="btn btn-link text-light small text-decoration-none">
            Volver al inicio de sesion
          </button>
        </div>

      </div>
    </div>
  );
};

const LoginPage = () => {

  const [tipoUsuario, setTipoUsuario] = useState('usuario');
  const [formData, setFormData] = useState({ correo_acceso: '', contrasena: '' });
  const [error, setError] = useState('');

  const handleTipoChange = (tipo) => {
    setTipoUsuario(tipo);
    setError('');
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const rutas = {
      usuario: 'http://localhost:3000/usuarios/login',
      empresa: 'http://localhost:3000/empresas/login'
    };
    try {
      const res = await fetch(rutas[tipoUsuario], {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      console.log(data);
      if (res.ok) {
        if (tipoUsuario === 'empresa') {
          // El backend devuelve { message, empresa } por eso usamos data.empresa
          localStorage.setItem('empresa_id', data.empresa.id_empresa);
          localStorage.setItem('empresa_nombre', data.empresa.nombre_empresa);
          localStorage.setItem('usuario', JSON.stringify(data.empresa));
          window.location.href = '/paquetes-empresariales';
        } else {
          //  Para usuario
          localStorage.setItem('usuario_id', data.id_usuario);
          localStorage.setItem('usuario', JSON.stringify(data));
          window.location.href = '/usuario';
        }
      } else {
        setError(data.message || data.error || 'Credenciales incorrectas');
      }
    } catch (error) {
      console.error(error);
      setError('Error del servidor');
    }
  };

  if (tipoUsuario === 'admin') {
    return <LoginAdmin onVolver={() => setTipoUsuario('usuario')} />;
  }

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">

        {/* Panel izquierdo */}
        <div className="col-md-6 d-flex flex-column justify-content-center align-items-center text-center text-white left-panel">
          <div className="mb-3">
            <img src={logo}id="Logo"style={{width: "700px",height: "600px",objectFit: "contain"}}alt="Logo"/>

          </div>
        </div>

        {/* Panel derecho */}
        <div className="col-md-6 d-flex justify-content-center align-items-center bg-white">
          <div className="w-75">

            <h3 className="fw-bold mb-3 text-center" style={{ color: '#5B2583' }}>
              Inicio de sesion
            </h3>

            <div className="d-flex justify-content-center gap-3 mb-4">
              <button type="button"className={`btn-tipo ${tipoUsuario === 'usuario' ? 'activo' : ''}`}onClick={() => handleTipoChange('usuario')}>
                USUARIO
              </button>
              <button type="button"className={`btn-tipo ${tipoUsuario === 'empresa' ? 'activo' : ''}`} onClick={() => handleTipoChange('empresa')}>
                EMPRESA
              </button>
              <button type="button"className={`btn-tipo ${tipoUsuario === 'admin' ? 'activo' : ''}`}onClick={() => handleTipoChange('admin')} >
                ADMINISTRADOR
              </button>
            </div>

            {error && (
              <div className="alert alert-danger text-center py-2">{error}</div>
            )}

            <form onSubmit={handleLogin}>

              <div className="mb-3">
                <label htmlFor="correo_acceso" className="form-label fw-bold">
                  Correo electronico
                </label>
                <input
                  type="email"
                  className="form-control rounded-4" id="correo_acceso" placeholder="Ingresa tu correo"value={formData.correo_acceso}onChange={handleInputChange}required />
              </div>

              <div className="mb-3">
                <label htmlFor="contrasena" className="form-label fw-bold">
                  Contrasena
                </label>
                <input type="password"className="form-control rounded-4"id="contrasena"placeholder="Ingresa tu contrasena"value={formData.contrasena}onChange={handleInputChange} required />
                <div className="text-start mt-1">
                  <a href="/restablecer-contrasena"className="small text-decoration-none text-secondary d-block mx-auto">
                    Olvidaste tu contrasena?
                  </a>
                </div>
              </div>

              <button type="submit"className="btn btn-primary w-50 d-block mx-auto rounded-4"style={{ backgroundColor: '#5B2583', borderColor: '#5B2583' }}>
                Ingresar
              </button>

              <div className="text-center mt-3">
                <span className="text-dark fw-bold">Eres nuevo? </span>
                <Link to={tipoUsuario === 'empresa' ? '/Registro-empresa' : '/Registro-usuario'}className="fw-semibold text-decoration-underline ms-1">
                  Crea una cuenta
                </Link>
              </div>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
