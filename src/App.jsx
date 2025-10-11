import React, { useState } from "react";
import { Container, Row, Col, Nav, Card } from "react-bootstrap";
import ListaDocentes from "./pages/ListaDocentes";
import ListaEstudiantes from "./pages/Lista_Estudiantes";
import ListaFutbolistas from "./pages/ListaFutbolistas";
import "./App.css";

const AppPrincipal = () => {
  const [paginaActiva, setPaginaActiva] = useState("docentes");

  const navegarPagina = (pagina) => {
    setPaginaActiva(pagina);
  };

  const renderizarPaginaActiva = () => {
    switch (paginaActiva) {
      case "docentes":
        return <ListaDocentes />;
      case "estudiantes":
        return <ListaEstudiantes />;
      case "futbolistas":
        return <ListaFutbolistas />;
      default:
        return <ListaDocentes />;
    }
  };

  const titulos = {
    docentes: "Formulario de Docentes",
    estudiantes: "Listado de Estudiantes",
    futbolistas: "Listado de Futbolistas",
  };

  return (
    <Container fluid className="p-0" style={{ minHeight: "100vh" }}>
      <Row className="g-0">
        {/* === MENÚ LATERAL === */}
        <Col xs={12} md={3} lg={2} className="bg-secondary text-white p-3 sidebar">
          <h5 className="mb-4 text-center">Menú Principal</h5>
          <Nav className="flex-column">

            <Nav.Link
              className={`text-white nav-item ${
                paginaActiva === "docentes" ? "active" : ""
              }`}
              onClick={() => navegarPagina("docentes")}
            >
              <i className="bi bi-person-badge"></i> Docentes
            </Nav.Link>

            <Nav.Link
              className={`text-white nav-item ${
                paginaActiva === "estudiantes" ? "active" : ""
              }`}
              onClick={() => navegarPagina("estudiantes")}
            >
              <i className="bi bi-people"></i> Estudiantes
            </Nav.Link>

            <Nav.Link
              className={`text-white nav-item ${
                paginaActiva === "futbolistas" ? "active" : ""
              }`}
              onClick={() => navegarPagina("futbolistas")}
            >
              <i className="bi bi-trophy"></i> Futbolistas
            </Nav.Link>

            <Nav.Link
              className="text-white mt-4 pt-3 border-top nav-item logout"
              onMouseOver={(e) =>
                (e.target.style.backgroundColor = "rgba(220, 53, 69, 0.8)")
              }
              onMouseOut={(e) =>
                (e.target.style.backgroundColor = "transparent")
              }
            >
              <i className="bi bi-box-arrow-right"></i> Cerrar sesión
            </Nav.Link>
          </Nav>
        </Col>

        {/* === CONTENIDO PRINCIPAL === */}
        <Col className="bg-light">
          {/* Encabezado */}
          <header className="bg-white shadow-sm border-bottom p-3">
            <div className="d-flex justify-content-between align-items-center">
              <h1 className="h4 text-dark mb-0">{titulos[paginaActiva]}</h1>
              <i className="bi bi-person-circle fs-3"></i>
            </div>
          </header>

          {/* Cuerpo */}
          <main className="p-4" style={{ minHeight: "calc(100vh - 80px)" }}>
            <Card className="shadow-sm">
              <Card.Body>{renderizarPaginaActiva()}</Card.Body>
            </Card>
          </main>
        </Col>
      </Row>
    </Container>
  );
};

export default AppPrincipal;
