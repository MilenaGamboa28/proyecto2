import React, { useEffect, useState } from "react";
import { Button, Table, Modal, Form, InputGroup } from "react-bootstrap";
import { fetchData, createData, updateData, deleteData } from "../services/api";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";

const ListaDocentes = () => {
  const [docentes, setDocentes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({
    nombres: "",
    apellidos: "",
    tipo_documento: "",
    sexo: "",
    asignatura: "",
    universidad: "",
  });

  useEffect(() => {
    cargarDocentes();
  }, []);

  const cargarDocentes = async () => {
    const data = await fetchData("docentes");
    setDocentes(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardarDocente = async () => {
    if (editando) {
      await updateData("docentes", editando.id_docente, form);
    } else {
      await createData("docentes", form);
    }
    setShowModal(false);
    setEditando(null);
    setForm({
      nombres: "",
      apellidos: "",
      tipo_documento: "",
      sexo: "",
      asignatura: "",
      universidad: "",
    });
    cargarDocentes();
  };

  const eliminarDocente = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este docente?")) {
      await deleteData("docentes", id);
      cargarDocentes();
    }
  };

  const docentesFiltrados = docentes.filter((d) =>
    d.nombres.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2>📘 Lista de Docentes</h2>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <Button onClick={() => setShowModal(true)}>
          <FaPlus /> Nuevo Registro
        </Button>

        <InputGroup style={{ width: "300px" }}>
          <InputGroup.Text><FaSearch /></InputGroup.Text>
          <Form.Control
            placeholder="Buscar docente..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </InputGroup>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombres</th>
            <th>Apellidos</th>
            <th>Tipo Doc.</th>
            <th>Sexo</th>
            <th>Asignatura</th>
            <th>Universidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {docentesFiltrados.map((d) => (
            <tr key={d.id_docente}>
              <td>{d.id_docente}</td>
              <td>{d.nombres}</td>
              <td>{d.apellidos}</td>
              <td>{d.tipo_documento}</td>
              <td>{d.sexo}</td>
              <td>{d.asignatura}</td>
              <td>{d.universidad}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => {
                    setEditando(d);
                    setForm(d);
                    setShowModal(true);
                  }}
                >
                  <FaEdit />
                </Button>{" "}
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => eliminarDocente(d.id_docente)}
                >
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editando ? "Editar Docente" : "Nuevo Docente"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Control
              className="mb-2"
              placeholder="Nombres"
              name="nombres"
              value={form.nombres}
              onChange={handleChange}
            />
            <Form.Control
              className="mb-2"
              placeholder="Apellidos"
              name="apellidos"
              value={form.apellidos}
              onChange={handleChange}
            />
            <Form.Select
              className="mb-2"
              name="tipo_documento"
              value={form.tipo_documento}
              onChange={handleChange}
            >
              <option value="">Tipo de documento</option>
              <option value="CC">Cédula</option>
              <option value="TI">Tarjeta de Identidad</option>
              <option value="CE">Cédula de Extranjería</option>
            </Form.Select>
            <Form.Select
              className="mb-2"
              name="sexo"
              value={form.sexo}
              onChange={handleChange}
            >
              <option value="">Sexo</option>
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
            </Form.Select>
            <Form.Control
              className="mb-2"
              placeholder="Asignatura"
              name="asignatura"
              value={form.asignatura}
              onChange={handleChange}
            />
            <Form.Control
              className="mb-2"
              placeholder="Universidad"
              name="universidad"
              value={form.universidad}
              onChange={handleChange}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={guardarDocente}>
            Guardar
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ListaDocentes;
