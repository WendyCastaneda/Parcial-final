import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const LoginAdmin = () => {

  const [username, setUsername] =
    useState('');

  const [password, setPassword] =
    useState('');

  const [error, setError] =
    useState('');

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await fetch(
        'http://localhost:3000/admin/login',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            username,
            password
          })
        }
      );

      const data = await res.json();

      if (res.ok) {

        localStorage.setItem(
          'admin',
          JSON.stringify(data)
        );

        window.location.href = '/admin';

      } else {

        setError(
          data.message ||
          'Credenciales incorrectas'
        );
      }

    } catch (error) {

      console.error(error);

      setError(
        'Error del servidor'
      );
    }
  };

  return (

    <div className="vh-100 d-flex justify-content-center align-items-center text-white"style={{background: 'linear-gradient(180deg,#2d2f7f,#140c2e)' }}>

      <div className="text-center" style={{ width: '320px' }}>

        <h2 className="mb-5 fw-semibold">Inicio de sesión </h2>

        <form onSubmit={handleLogin}>

          {/* USUARIO */}

          <div className="input-group mb-3">
            <span className="input-group-text bg-transparent text-white border-white rounded-start-pill">
              <i className="bi bi-person"></i>
            </span>

            <input type="text"className="form-control bg-transparent text-white border-white rounded-end-pill"placeholder="Usuario"value={username}onChange={(e) =>setUsername(e.target.value)} required/>

          </div>

          {/* PASSWORD */}

          <div className="input-group mb-3">

            <span className="input-group-text bg-transparent text-white border-white rounded-start-pill"><i className="bi bi-key"></i></span>

            <input type="password" className="form-control bg-transparent text-white border-white rounded-end-pill"placeholder="Contraseña"value={password}onChange={(e) =>setPassword(e.target.value)} required />
          </div>

          {/* ERROR */}

          {error && (
            <div className="alert alert-danger py-2">
              {error}
            </div>
          )}

          {/* LINK */}

          <div className="mb-4">
            <a href="#" className="text-decoration-none text-light small">
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          {/* BOTÓN */}

          <button type="submit"className="btn rounded-pill px-4"style={{background: '#7c6cff', color: 'white' }}>
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginAdmin;