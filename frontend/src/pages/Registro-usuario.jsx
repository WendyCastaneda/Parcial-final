import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../usuario-monse.css';

const RegistroUsuario = () => {

  const [formData, setFormData] = useState({
    correo_acceso: '',
    contrasena: '',
    nombre: '',
    apellido: '',
    nacionalidad: '',
    genero: '',
    fecha_dia: '',
    fecha_mes: '',
    fecha_anio: '',
    departamento: '',
    ciudad: '',
    telefono: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {

    const { id, value, name } = e.target;

    setFormData(prev => ({
      ...prev,
      [id || name]: value
    }));
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError('');
    setSuccess('');

    try {

      const res = await fetch(
        'http://localhost:3000/usuarios',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify(formData)
        }
      );

      const data = await res.json();

      console.log(data);

      if (res.ok) {

        setSuccess('Usuario registrado correctamente');

        setTimeout(() => {
          window.location.href = '/';
        }, 1500);

      } else {

        setError(
          data.message || 'Error al registrar usuario'
        );
      }

    } catch (error) {

      console.error(error);

      setError('Error del servidor');
    }
  };

  return (

    <div className="registro">
      <div className="form-container">

        <h3 className="title">¡Encuentra tu próximo empleo!</h3>

        <p className="subtitle"> Regístrate y postúlate</p>

        <form onSubmit={handleSubmit}>

          <h5 className="section-title"> Datos de la cuenta</h5>

          <div className="mb-3">

            <label> Correo electrónico *</label>

            <input type="email"id="correo_acceso"className="form-control"required value={formData.correo_acceso}onChange={handleInputChange}/>

          </div>

          <div className="mb-3">
            <label> Contraseña *</label>
            <input type="password" id="contrasena" className="form-control" required value={formData.contrasena} onChange={handleInputChange}/>
          </div>

          <hr className="divider" />

          <h5 className="section-title"> Datos Generales</h5>

          <div className="mb-3">
            <label> Nombres *</label>
            <input type="text"id="nombre"className="form-control"required value={formData.nombre}onChange={handleInputChange}/>
          </div>

          <div className="mb-3">
            <label>Apellidos *</label>
            <input type="text"id="apellido"className="form-control"requiredvalue={formData.apellido}onChange={handleInputChange}/>
          </div>

          <div className="mb-3">
            <label> Nacionalidad *</label>

            <select id="nacionalidad"className="form-select"value={formData.nacionalidad}onChange={handleInputChange}>

              <option value="">
                Seleccione
              </option>

              <option value="Salvadoreño">
                Salvadoreño
              </option>

              <option value="Guatemalteco">
                Guatemalteco
              </option>

            </select>

          </div>

          <label>Género *</label>

          <div className="d-flex mb-3">

            <div className="form-check me-2">
              <input type="radio"className="form-check-input" name="genero"value="Femenino"onChange={handleInputChange}/>
              <label className="form-check-label">Femenino</label>
            </div>

            <div className="form-check me-2">
              <input type="radio"className="form-check-input"name="genero"value="Masculino"onChange={handleInputChange}/>
              <label className="form-check-label">
                Masculino
              </label>
            </div>

            <div className="form-check me-2">
              <input type="radio"className="form-check-input"name="genero"value="Otro"onChange={handleInputChange}/>
              <label className="form-check-label">
                Otro
              </label>
            </div>
          </div>

          <label> Fecha de nacimiento * </label>

          <div className="row mb-3">
            <div className="col">
              <select id="fecha_dia"className="form-select"value={formData.fecha_dia}onChange={handleInputChange}>

                <option value=""> Día </option>
                <option value="01">01</option>
                <option value="02">02</option>

              </select>
            </div>

            <div className="col">

              <select id="fecha_mes"className="form-select"value={formData.fecha_mes}onChange={handleInputChange}>

                <option value="">Mes</option>
                <option value="01">Enero</option>
                <option value="02">Febrero</option>

              </select>

            </div>

            <div className="col">

              <select id="fecha_anio"className="form-select"value={formData.fecha_anio}onChange={handleInputChange}>

                <option value=""> Año</option>
                <option value="2000">2000</option>
                <option value="1999">1999</option>

              </select>
            </div>
          </div>

          <h5 className="section-title">Datos de Contacto</h5>

          <div className="mb-3">

            <label> Departamento *</label>

            <select id="departamento"className="form-select"value={formData.departamento}onChange={handleInputChange}>

              <option value="">
                Seleccione
              </option>

              <option value="Santa Ana">
                Santa Ana
              </option>

              <option value="San Salvador">
                San Salvador
              </option>

            </select>

          </div>

          <div className="mb-3">

            <label>Ciudad *</label>

            <select id="ciudad"className="form-select"value={formData.ciudad}onChange={handleInputChange}>

              <option value="">
                Seleccione
              </option>

              <option value="Santa Ana">
                Santa Ana
              </option>

              <option value="Chalchuapa">
                Chalchuapa
              </option>

            </select>
          </div>

          <div className="mb-3">
            <label>Teléfono de contacto 1 *</label>
            <input type="text"id="telefono"className="form-control"placeholder="7777-7777"value={formData.telefono}onChange={handleInputChange}/>
          </div>

          {error && (

            <div className="alert alert-danger">
              {error}
            </div>

          )}

          {success && (

            <div className="alert alert-success">
              {success}
            </div>

          )}

          <p style={{ fontSize: '13px' }}>*Al hacer clic en Registrarme aceptalas condiciones de uso de Job-Match.</p>

          <button type="submit" className="btn-registro w-100">
            Registrarme
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistroUsuario;