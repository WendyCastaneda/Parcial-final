import React, { useState, useEffect } from "react";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import logo from "../multimedia/logo2.png";

const BuscarCV = () => {
  const empresaId = localStorage.getItem("empresa_id") || 1;

  const [busquedaCargo, setBusquedaCargo] = useState("");
  const [busquedaCiudad, setBusquedaCiudad] = useState("");
  const [candidatos, setCandidatos] = useState([]);
  const [candidatoSeleccionado, setCandidatoSeleccionado] = useState(null);
  const [formMensaje, setFormMensaje] = useState({ asunto: "", mensaje: "" });
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  useEffect(() => {
    const obtenerCandidatos = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/postulaciones/empresa/${empresaId}`
        );
        const data = await response.json();
        console.log(data);
        setCandidatos(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log(error);
        setCandidatos([]);
      }
    };
    obtenerCandidatos();
  }, [empresaId]);

  const handleEnviarMensaje = async () => {
    if (!formMensaje.asunto || !formMensaje.mensaje) return;
    setEnviando(true);
    try {
      const response = await fetch("http://localhost:3000/mensajes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          empresa_id: empresaId,
          usuario_id: candidatoSeleccionado.id_usuario,
          asunto: formMensaje.asunto,
          mensaje: formMensaje.mensaje,
        }),
      });
      if (response.ok) {
        setEnviado(true);
        setFormMensaje({ asunto: "", mensaje: "" });
        setTimeout(() => setEnviado(false), 3000);
      }
    } catch (error) {
      console.log(error);
    }
    setEnviando(false);
  };

  const handleEstado = async (estado) => {
    try {
      const response = await fetch(
        `http://localhost:3000/postulaciones/${candidatoSeleccionado.id}/estado`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ estado }),
        }
      );
      if (response.ok) {
        setCandidatos(candidatos.map((c) =>
          c.id === candidatoSeleccionado.id ? { ...c, estado } : c
        ));
        setCandidatoSeleccionado({ ...candidatoSeleccionado, estado });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const candidatosFiltrados = candidatos.filter((candidato) => {
    const coincideCargo = (candidato.titulo || "")
      .toLowerCase()
      .includes(busquedaCargo.toLowerCase());
    const coincideCiudad = (candidato.ciudad || "")
      .toLowerCase()
      .includes(busquedaCiudad.toLowerCase());
    return coincideCargo && coincideCiudad;
  });

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "#5b5f97" }}>
        <div className="container">
          <img  src={logo}id="Logo"style={{  width: "200px", height: "70px", objectFit: "contain" }} alt="Logo"/>
          <button className="navbar-toggler"type="button"data-bs-toggle="collapse"data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <div className="navbar-nav">
              <a className="nav-link text-white mx-3" href="/paquetes-empresariales">Inicio</a>
              <a className="nav-link text-white mx-3" href="/datos-empresa">Mi empresa</a>
              <a className="nav-link text-white mx-3" href="#">Reclutamiento</a>
            </div>
          </div>
        </div>
      </nav>

      {/* TABS */}
      <div className="container mt-4 border border-dark rounded p-3"style={{ backgroundColor: "#ECECFA" }}>
        <div className="row justify-content-center">
          <div className="col-12 col-md-10">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center border rounded p-3">
              <a href="/mis-ofertas" className="btn"><strong>Mis ofertas</strong></a>
              <a href="/publicar-oferta" className="btn"><strong>Publicar oferta</strong></a>
              <a href="/buscar-cv" className="btn rounded-pill px-4 fw-bold" style={{ backgroundColor: "#A3A8D3", color: "black" }}>
                Buscar CV
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* BUSCADOR */}
      <div className="container text-center mt-4">
        <h3 style={{ color: "#570B6F", fontWeight: "bold" }}>
          ¡Explora currículums según el perfil que necesitas!
        </h3>
        <div className="input-group border border-dark rounded-pill overflow-hidden mt-3">
          <span className="input-group-text bg-white border-0">
            <i className="bi bi-briefcase" style={{ color: "#7E3A93" }}></i>
          </span>
          <input type="text"className="form-control border-0"placeholder="Ej: Administrador, secretaria"value={busquedaCargo}onChange={(e) => setBusquedaCargo(e.target.value)}/>
          <div style={{width: "1px",height: "25px",backgroundColor: "black", alignSelf: "center",}}></div>
          <span className="input-group-text bg-white border-0">
            <i className="bi bi-geo-alt" style={{ color: "#7E3A93" }}></i>
          </span>
          <input type="text" className="form-control border-0" placeholder="Ej: Santa Ana" value={busquedaCiudad} onChange={(e) => setBusquedaCiudad(e.target.value)} />
        </div>
      </div>

      {/* RESULTADOS */}
      <div className="container mt-4 mb-5">
        <div className="row">

          {/* LISTA */}
          <div className="col-12 col-lg-5">
            <h5 className="fw-bold mb-3">RESULTADOS:</h5>
            {candidatosFiltrados.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="bi bi-inbox fs-1"></i>
                <p className="mt-2">No se encontraron candidatos.</p>
              </div>
            ) : (
              candidatosFiltrados.map((candidato) => (
                <div
                  key={candidato.id}
                  className={`p-3 mb-3 border rounded-4 ${
                    candidatoSeleccionado?.id === candidato.id
                      ? "border-primary"
                      : ""
                  }`}
                  style={{ backgroundColor: "#ECECFA", cursor: "pointer" }}
                  onClick={() => setCandidatoSeleccionado(candidato)}
                >
                  <div className="d-flex gap-3 align-items-center">
                    <div
                      className="rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
                      style={{
                        width: "52px",
                        height: "52px",
                        backgroundColor: "#a3a8d3",
                        color: "#26215C",
                        fontWeight: "bold",
                      }}
                    >
                      {candidato.nombre?.charAt(0)}
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="fw-bold mb-1">
                        {candidato.nombre} {candidato.apellido}
                      </h6>
                      <p className="mb-1">{candidato.titulo}</p>
                      <p className="text-muted mb-1">{candidato.ciudad}</p>
                    </div>
                    {candidato.estado === "aceptado" && (
                      <span className="badge bg-success rounded-pill">Aceptado</span>
                    )}
                    {candidato.estado === "denegado" && (
                      <span className="badge bg-danger rounded-pill">Denegado</span>
                    )}
                    {(!candidato.estado || candidato.estado === "pendiente") && (
                      <span className="badge bg-warning text-dark rounded-pill">Pendiente</span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* DETALLE */}
          <div className="col-12 col-lg-7 mt-4 mt-lg-0">
            {candidatoSeleccionado ? (
              <div className="border rounded-4 p-4 bg-white">
                <div className="d-flex align-items-center gap-3">
                  <div className="rounded-circle d-flex justify-content-center align-items-center"style={{ width: "60px", height: "60px", backgroundColor: "#a3a8d3",color: "#26215C",fontWeight: "bold",fontSize: "20px",}} >
                    {candidatoSeleccionado.nombre?.charAt(0)}
                  </div>
                  <div>
                    <h4 className="fw-bold">
                      {candidatoSeleccionado.nombre}{" "}
                      {candidatoSeleccionado.apellido}
                    </h4>
                    <p className="text-muted mb-0">
                      {candidatoSeleccionado.titulo}
                    </p>
                  </div>
                </div>

                <hr />

                <h6 style={{ color: "#5b5f97" }} className="fw-bold">
                  Información
                </h6>
                <p><strong>Ciudad:</strong> {candidatoSeleccionado.ciudad}</p>
                <p><strong>Experiencia:</strong> {candidatoSeleccionado.experiencia}</p>
                <p><strong>Email:</strong> {candidatoSeleccionado.correo}</p>

                <h6 style={{ color: "#5b5f97" }} className="fw-bold mt-4">
                  Estudios
                </h6>
                <p>{candidatoSeleccionado.estudios}</p>

                <h6 style={{ color: "#5b5f97" }} className="fw-bold mt-4">
                  Conocimientos
                </h6>
                <p>{candidatoSeleccionado.conocimientos}</p>

                <div className="d-flex gap-2 mt-4 flex-wrap">
                  {candidatoSeleccionado.archivo_url && (
                    <a href={candidatoSeleccionado.archivo_url} target="_blank" rel="noreferrer" className="btn text-white rounded-pill" style={{ backgroundColor: "#5B5F97" }}>
                      Ver CV
                    </a>
                  )}

                  <button className="btn rounded-pill"style={{  backgroundColor: "#ECECFA",border: "1px solid #5b5f97",color: "#5b5f97",}}data-bs-toggle="modal"data-bs-target="#modalContactar">
                    Contactar
                  </button>

                  {candidatoSeleccionado.estado === "aceptado" ? (
                    <span className="badge bg-success d-flex align-items-center px-3 rounded-pill fs-6">
                      <i className="bi bi-check-lg me-1"></i> Aceptado
                    </span>
                  ) : candidatoSeleccionado.estado === "denegado" ? (
                    <span className="badge bg-danger d-flex align-items-center px-3 rounded-pill fs-6">
                      <i className="bi bi-x-lg me-1"></i> Denegado
                    </span>
                  ) : (
                    <>
                      <button className="btn rounded-pill text-white"style={{ backgroundColor: "#28a745" }}onClick={() => handleEstado("aceptado")}>
                        <i className="bi bi-check-lg me-1"></i>
                        Aceptar
                      </button>
                      <button className="btn rounded-pill text-white"style={{ backgroundColor: "#dc3545" }}onClick={() => handleEstado("denegado")}>
                        <i className="bi bi-x-lg me-1"></i>
                        Denegar
                      </button>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-5 text-muted">
                <i className="bi bi-person-vcard fs-1"></i>
                <p className="mt-2">Selecciona un candidato.</p>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* MODAL CONTACTAR */}
      <div className="modal fade" id="modalContactar" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-4">

            <div className="modal-header"style={{ backgroundColor: "#5b5f97" }} >
              <h5 className="modal-title text-white fw-bold"> <i className="bi bi-envelope me-2"></i> Contactar a {candidatoSeleccionado?.nombre}{" "} {candidatoSeleccionado?.apellido}</h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body p-4">
              {enviado && (
                <div className="alert alert-success d-flex align-items-center gap-2">
                  <i className="bi bi-check-circle-fill"></i>
                  Mensaje enviado correctamente
                </div>
              )}

              <div className="mb-3 p-2 rounded-3"style={{ backgroundColor: "#ECECFA" }}>
                <small className="text-muted">Para:</small>
                <p className="mb-0 fw-bold">{candidatoSeleccionado?.nombre}{" "}{candidatoSeleccionado?.apellido}</p>
                <small className="text-muted">
                  {candidatoSeleccionado?.correo}
                </small>
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Asunto</label>
                <input type="text" className="form-control rounded-3"placeholder="Ej: Oportunidad laboral en nuestra empresa"value={formMensaje.asunto}onChange={(e) =>setFormMensaje({ ...formMensaje, asunto: e.target.value })}/>
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Mensaje</label>
                <textarea
                  className="form-control rounded-3"
                  rows={5}
                  placeholder="Escribe tu mensaje aquí..."
                  value={formMensaje.mensaje}
                  onChange={(e) =>
                    setFormMensaje({ ...formMensaje, mensaje: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn rounded-pill px-4"data-bs-dismiss="modal"style={{ border: "1px solid #5b5f97", color: "#5b5f97" }}onClick={() => setFormMensaje({ asunto: "", mensaje: "" })}>
                Cancelar
              </button>
              <button className="btn text-white rounded-pill px-4" style={{ backgroundColor: "#5b5f97" }}onClick={handleEnviarMensaje}disabled={ enviando || !formMensaje.asunto || !formMensaje.mensaje }>
                {enviando ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Enviando...
                  </>
                ) : (
                  <>
                    <i className="bi bi-send me-2"></i>
                    Enviar mensaje
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default BuscarCV;