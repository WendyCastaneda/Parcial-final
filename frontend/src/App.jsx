import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import RegistroUsuario from "./pages/Registro-usuario";
import RegistroEmpresa from "./pages/Registro-empresa";
import LoginAdmin from "./pages/Login-admin";

import Dashboard from "./pages/Dashboard";

import DashboardEmpresa from "./pages/dashboard-empresa";

import MisOfertas from "./pages/MisOfertas";

import PaquetesEmpresariales from "./pages/PaquetesEmpresariales";

import DatosEmpresa from "./pages/Datos-empresa";

import BuscarCV from "./pages/BuscarCV";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/login-admin"
          element={<LoginAdmin />}
        />

        {/* REGISTRO */}
        <Route
          path="/registro-usuario"
          element={<RegistroUsuario />}
        />

        <Route
          path="/registro-empresa"
          element={<RegistroEmpresa />}
        />

        {/* ADMIN */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* EMPRESA */}
        <Route
          path="/dashboard-empresa"
          element={<DashboardEmpresa />}
        />

        {/* MIS OFERTAS */}
        <Route
          path="/mis-ofertas"
          element={<MisOfertas />}
        />

        {/* BUSCAR CV */}
        <Route
          path="/buscar-cv"
          element={<BuscarCV />}
        />

        {/* PAQUETES */}
        <Route
          path="/paquetes-empresariales"
          element={<PaquetesEmpresariales />}
        />

        {/* DATOS EMPRESA */}
        <Route
          path="/datos-empresa"
          element={<DatosEmpresa />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;