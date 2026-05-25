import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import logo from "../multimedia/logo1.png";
import logo2 from "../multimedia/logo2.png";

const RegistroEmpresa = () => {

  const [formData, setFormData] = useState({

    nombre_contacto: '',
    telefono: '',
    correo_acceso: '',
    contrasena: '',
    nombre_empresa: '',
    razon_social: '',
    pais: '',
    nit: '',
    departamento: '',
    ciudad: '',
    sector: '',
    num_trabajadores: '',
    num_vacantes_anuales: ''

  });

  const [archivo, setArchivo] = useState(null);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {

    const { id, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleFileChange = (e) => {

    setArchivo(e.target.files[0]);
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError('');
    setSuccess('');

    const datos = new FormData();

    Object.keys(formData).forEach(key => {

      datos.append(key, formData[key]);
    });

    datos.append('registro_fiscal', archivo);

    try {

      const res = await fetch('http://localhost:3000/empresas', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(formData)
       });

      const data = await res.json();

      console.log(data);

      if (res.ok) {

        setSuccess(
          'Empresa registrada correctamente'
        );

        setTimeout(() => {

          window.location.href = '/';

        }, 1500);

      } else {

        setError(
          data.message || 'Error al registrar'
        );
      }

    } catch (error) {

      console.error(error);

      setError('Error del servidor');
    }
  };

  return (

    <div className="bg-morado p-4 d-flex align-items-center"style={{ backgroundColor: '#5b5f97',minHeight: '100vh'}}>
      <div className="container">
        <div className="row">

          {/* Formulario */}

          <div className="col-lg-6 col-md-6">

            <div className="bg-white rounded-4 p-5">

              {/* Logo y título */}

              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-white rounded-3 p-2">
                  <img  src={logo}id="Logo"style={{  width: "100px", height: "70px", objectFit: "contain" }} alt="Logo"/>
                </div>

                <h5 className="text-purple fw-semibold mb-0">
                  Registro de cuenta empresarial
                </h5>
              </div>

              <form onSubmit={handleSubmit}>

                {/* Nombre y teléfono */}
                <div className="row mb-2">
                  <div className="col-6">
                    <input type="text" id="nombre_contacto"className="form-control border-dark"placeholder="Nombres y apellidos"value={formData.nombre_contacto}onChange={handleInputChange}required />
                  </div>

                  <div className="col-6">
                    <input type="text"id="telefono"className="form-control border-dark"placeholder="Teléfono"value={formData.telefono}onChange={handleInputChange} required/>
                  </div>
                </div>

                {/* Correo y contraseña */}

                <div className="row mb-2">
                  <div className="col-6">
                    <input type="email"id="correo_acceso"className="form-control border-dark"placeholder="Correo de acceso"value={formData.correo_acceso}onChange={handleInputChange}required />
                  </div>

                  <div className="col-6">
                    <input type="password" id="contrasena"className="form-control border-dark"placeholder="Contraseña"value={formData.contrasena} onChange={handleInputChange}required/>
                  </div>
                </div>

                {/* Empresa */}

                <div className="row mb-2">
                  <div className="col-6">

                    <input type="text"id="nombre_empresa"className="form-control border-dark"placeholder="Nombre de la empresa"value={formData.nombre_empresa}onChange={handleInputChange}required/>

                  </div>

                  <div className="col-6">

                    <input type="text"id="razon_social"className="form-control border-dark"placeholder="Razón social"value={formData.razon_social}onChange={handleInputChange} required/>

                  </div>

                </div>

                {/* País y NIT */}

                <div className="row mb-2">

                  <div className="col-6">

                    <select id="pais"className="form-select border-dark"value={formData.pais}onChange={handleInputChange} required>

                      <option value="">
                        País
                      </option>

                      <option value="El Salvador">
                        El Salvador
                      </option>

                    </select>

                  </div>

                  <div className="col-6">

                    <input type="text" id="nit"className="form-control border-dark"placeholder="NIT"value={formData.nit} onChange={handleInputChange} required />

                  </div>
                </div>

                {/* Departamento y ciudad */}

                <div className="row mb-2">
                  <div className="col-6">

                    <select id="departamento"className="form-select border-dark"value={formData.departamento} onChange={handleInputChange} required>

                      <option value="">
                        Departamento
                      </option>

                      <option value="Santa Ana">
                        Santa Ana
                      </option>

                      <option value="San Salvador">
                        San Salvador
                      </option>

                      <option value="Ahuachapan">
                        Ahuachapan
                      </option>

                      <option value="San Miguel">
                        San Miguel
                      </option>

                    </select>
                  </div>

                  <div className="col-6">

                    <select id="ciudad" className="form-select border-dark"value={formData.ciudad}onChange={handleInputChange}required>

                      <option value="">
                        Ciudad
                      </option>

                      <option value="Santa Ana">
                        Santa Ana
                      </option>

                    </select>
                  </div>
                </div>

                {/* Sector y trabajadores */}

                <div className="row mb-2">
                  <div className="col-6">
                    <select id="sector"className="form-select border-dark"value={formData.sector} onChange={handleInputChange} required>

                      <option value="">
                        Selecciona el sector
                      </option>

                      <option value="Publico">
                        Público
                      </option>

                      <option value="Privado">
                        Privado
                      </option>

                    </select>
                  </div>

                  <div className="col-6">
                    <select id="num_trabajadores" className="form-select border-dark" value={formData.num_trabajadores} onChange={handleInputChange}required>

                      <option value="">
                        Nº de trabajadores
                      </option>

                      <option value="30 trabajadores">
                        30 trabajadores
                      </option>

                      <option value="300 trabajadores">
                        300 trabajadores
                      </option>

                      <option value="300+ trabajadores">
                        300+ trabajadores
                      </option>
                    </select>
                  </div>
                </div>

                {/* Vacantes y archivo */}

                <div className="row mb-3">

                  <div className="col-6">
                    <select id="num_vacantes_anuales" className="form-select border-dark"value={formData.num_vacantes_anuales}onChange={handleInputChange}required >
                      <option value="">
                        Nº de vacantes anuales
                      </option>

                      <option value="100 vacantes">
                        100 vacantes
                      </option>

                      <option value="200 vacantes">
                        200 vacantes
                      </option>

                      <option value="200+ vacantes">
                        200+ vacantes
                      </option>
                    </select>
                  </div>

                  <div className="col-6">
                    <label className="form-control form-control-sm border-dark d-flex align-items-center">
                      <i className="fa-solid fa-upload me-2"></i>
                      <span className="text-muted">
                        {archivo
                          ? archivo.name
                          : 'Adjuntar registro fiscal'}
                      </span>
                      <input type="file"className="d-none"onChange={handleFileChange}/>
                    </label>
                  </div>
                </div>

                {/* Error */}

                {error && (
                  <div className="alert alert-danger rounded-pill text-center py-2 mb-2"><i className="fa-solid fa-circle-exclamation me-2"></i>
                    {error}
                  </div>
                )}

                {/* Success */}

                {success && (
                  <div className="alert alert-success rounded-pill text-center py-2 mb-2"> {success}</div>
                )}

                {/* Botón */}

                <div className="d-flex justify-content-center">
                  <button type="submit" className="btn btn-morado text-white rounded-pill px-4 py-2 border-0" style={{  backgroundColor: '#5b5f97' }}>
                    Crear cuenta
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Logo lado derecho */}

          <div className="col-lg-6 col-md-6 d-flex flex-column justify-content-center align-items-center">
            <div className="text-center">
              <img  src={logo2}id="Logo2"style={{  width: "300px", height: "150px", objectFit: "contain" }} alt="Logo2"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistroEmpresa;