import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

const Admin = () => {

  const [totalUsuarios, setTotalUsuarios] = useState(0);
  const [totalEmpresas, setTotalEmpresas] = useState(0);
  const [totalVacantes, setTotalVacantes] = useState(0);
  const [totalVencidas, setTotalVencidas] = useState(0);
  const [empresas, setEmpresas] = useState([]);

  useEffect(() => {
    obtenerDatos();
  }, []);

  const obtenerDatos = async () => {
    try {

      const usuariosRes = await fetch('http://localhost:3000/usuarios');
      const usuariosData = await usuariosRes.json();
      setTotalUsuarios(usuariosData.length);

      const empresasRes = await fetch('http://localhost:3000/empresas');
      const empresasData = await empresasRes.json();
      setEmpresas(empresasData);
      setTotalEmpresas(empresasData.length);

      const vacantesRes = await fetch('http://localhost:3000/vacantes');
      const vacantesData = await vacantesRes.json();
      setTotalVacantes(vacantesData.length);

      const vencidas = vacantesData.filter((v) => v.estado === 'vencida');
      setTotalVencidas(vencidas.length);

    } catch (error) {
      console.error(error);
    }
  };

  const usersChartData = {
    labels: ['Usuarios', 'Empresas', 'Vacantes'],
    datasets: [{ label: 'Totales', data: [totalUsuarios, totalEmpresas, totalVacantes] }]
  };

  const sectores = {};
  empresas.forEach((empresa) => {
    sectores[empresa.sector] = (sectores[empresa.sector] || 0) + 1;
  });

  const categoryChartData = {
    labels: Object.keys(sectores),
    datasets: [{ data: Object.values(sectores) }]
  };

  return (
    <div className="container-fluid">
      <div className="row">

        {/* SIDEBAR */}
        <div className="col-2 min-vh-100 p-4 text-white" style={{ background: '#1c164b' }}>

          <h5 className="mb-4"><i className="bi bi-person"></i>{' '}Panel Administrativo</h5>

          <div className="rounded px-3 py-2 mb-2 text-white d-flex align-items-center gap-2" style={{ background: '#2d266d' }}>
            <i className="bi bi-speedometer2"></i>
            Dashboard
          </div>

          <Link to="/admin/usuarios" className="rounded px-3 py-2 mb-2 text-white d-flex align-items-center gap-2 text-decoration-none">
          <i className="bi bi-people"></i>
            Usuarios
          </Link>

          <Link to="/dashboard-empresa"className="rounded px-3 py-2 mb-2 text-white d-flex align-items-center gap-2 text-decoration-none">
            <i className="bi bi-building"></i>
            Empresas
          </Link>

          <Link to="/"className="text-white text-decoration-none small mt-5 d-block">Cerrar sesion</Link>

        </div>

        {/* CONTENIDO */}
        <div className="col-10 bg-light p-4">

          {/* HEADER */}
          <div className="d-flex justify-content-end align-items-center mb-4">
            <i className="bi bi-bell me-3 fs-4"></i>
            <span className="me-2">Bienvenido, Admin</span>
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              className="rounded-circle"
              width="40"
              height="40"
              alt="admin"
            />
          </div>

          {/* TARJETAS */}
          <div className="row mb-4">

            <div className="col-md-3 mb-3">
              <div className="card text-white bg-secondary shadow-sm rounded">
                <div className="card-body py-3">
                  <small className="text-white-50">Usuarios Totales</small>
                  <div className="fw-bold fs-1">{totalUsuarios}</div>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="card bg-warning shadow-sm rounded">
                <div className="card-body py-3">
                  <small className="text-dark">Empresas Registradas</small>
                  <div className="fw-bold fs-1 text-dark">{totalEmpresas}</div>
                </div>
              </div>
            </div>

          </div>

          {/* GRAFICAS */}
          <h5>Estadisticas Recientes</h5>

          <div className="row mb-4">

            <div className="col-md-6 mb-3">
              <div className="card p-3">
                <h6>Crecimiento de Usuarios</h6>
                <Bar data={usersChartData} />
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div className="card p-3">
                <h6>Empresas por Sector</h6>
                <Doughnut data={categoryChartData} />
              </div>
            </div>
          </div>

          {/* ULTIMAS EMPRESAS */}
          <div className="row">
            <div className="col-lg-6 mb-3">
              <div className="card p-3">
                <h6>Ultimas Empresas Registradas</h6>
                <table className="table table-borderless mb-0">
                  <tbody>
                    {empresas.length > 0 ? (
                      empresas.slice(0, 5).map((empresa) => (
                        <tr key={empresa.id_empresa}>
                          <td>{empresa.nombre_empresa}</td>
                          <td>{empresa.sector}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td className="text-muted">Cargando...</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
