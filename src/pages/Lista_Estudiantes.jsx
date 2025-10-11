import React, { useEffect, useState } from "react";
import { Button, Table, Modal, Form, InputGroup } from "react-bootstrap";
import { fetchData, createData, updateData, deleteData } from "../services/api";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";

const ListaEstudiantes = () => {
  const [estudiantes, setEstudiantes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({
    nombres: "",
    apellidos: "",
    tipo_documento: "",
    sexo: "",
    carrera: "",
    semestre: "",
  });

  useEffect(() => {
    cargarEstudiantes();
  }, []);

  const cargarEstudiantes = async () => {
    const data = await fetchData("estudiantes");
    setEstudiantes(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardarEstudiante = async () => {
    if (editando) {
      await updateData("estudiantes", editando.id_estudiante, form);
    } else {
      await createData("estudiantes", form);
    }
    setShowModal(false);
    setEditando(null);
    setForm({
      nombres: "",
      apellidos: "",
      tipo_documento: "",
      sexo: "",
      carrera: "",
      semestre: "",
    });
    cargarEstudiantes();
  };

  const eliminarEstudiante = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este estudiante?")) {
      await deleteData("estudiantes", id);
      cargarEstudiantes();
    }
  };

  const estudiantesFiltrados = estudiantes.filter((e) =>
    e.nombres.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2>🎓 Lista de Estudiantes</h2>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <Button onClick={() => setShowModal(true)}>
          <FaPlus /> Nuevo Registro
        </Button>

        <InputGroup style={{ width: "300px" }}>
          <InputGroup.Text><FaSearch /></InputGroup.Text>
          <Form.Control
            placeholder="Buscar estudiante..."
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
            <th>Carrera</th>
            <th>Semestre</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {estudiantesFiltrados.map((e) => (
            <tr key={e.id_estudiante}>
              <td>{e.id_estudiante}</td>
              <td>{e.nombres}</td>
              <td>{e.apellidos}</td>
              <td>{e.tipo_documento}</td>
              <td>{e.sexo}</td>
              <td>{e.carrera}</td>
              <td>{e.semestre}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => {
                    setEditando(e);
                    setForm(e);
                    setShowModal(true);
                  }}
                >
                  <FaEdit />
                </Button>{" "}
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => eliminarEstudiante(e.id_estudiante)}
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
          <Modal.Title>{editando ? "Editar Estudiante" : "Nuevo Estudiante"}</Modal.Title>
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
              placeholder="Carrera"
              name="carrera"
              value={form.carrera}
              onChange={handleChange}
            />
            <Form.Control
              className="mb-2"
              placeholder="Semestre"
              name="semestre"
              value={form.semestre}
              onChange={handleChange}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={guardarEstudiante}>
            Guardar
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ListaEstudiantes;
