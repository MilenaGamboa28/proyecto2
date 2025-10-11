import React, { useEffect, useState } from "react";
import { Button, Table, Modal, Form, InputGroup } from "react-bootstrap";
import { fetchData, createData, updateData, deleteData } from "../services/api";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";

const ListaFutbolistas = () => {
  const [futbolistas, setFutbolistas] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    edad: "",
    posicion: "",
    equipo: "",
    nacionalidad: "",
  });

  useEffect(() => {
    cargarFutbolistas();
  }, []);

  const cargarFutbolistas = async () => {
    const data = await fetchData("futbolistas");
    setFutbolistas(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardarFutbolista = async () => {
    if (!form.nombre || !form.apellido || !form.posicion) {
      alert("Por favor completa todos los campos obligatorios");
      return;
    }

    try {
      if (editando) {
        await updateData("futbolistas", editando.id, form);
      } else {
        await createData("futbolistas", form);
      }
      setShowModal(false);
      setEditando(null);
      setForm({
        nombre: "",
        apellido: "",
        edad: "",
        posicion: "",
        equipo: "",
        nacionalidad: "",
      });
      cargarFutbolistas();
    } catch (error) {
      console.error("Error al guardar:", error);
      alert("❌ Ocurrió un error al guardar el futbolista.");
    }
  };

  const eliminarFutbolista = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este futbolista?")) {
      await deleteData("futbolistas", id);
      cargarFutbolistas();
    }
  };

  const futbolistasFiltrados = futbolistas.filter((f) =>
    `${f.nombre} ${f.apellido}`.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="text-primary mb-0">⚽ Lista de Futbolistas</h2>
        <Button variant="success" onClick={() => setShowModal(true)}>
          <FaPlus /> Nuevo Registro
        </Button>
      </div>

      <InputGroup className="mb-3 w-50 mx-auto">
        <InputGroup.Text><FaSearch /></InputGroup.Text>
        <Form.Control
          placeholder="Buscar futbolista..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </InputGroup>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Edad</th>
            <th>Posición</th>
            <th>Equipo</th>
            <th>Nacionalidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {futbolistasFiltrados.map((f) => (
            <tr key={f.id}>
              <td>{f.id}</td>
              <td>{f.nombre}</td>
              <td>{f.apellido}</td>
              <td>{f.edad}</td>
              <td>{f.posicion}</td>
              <td>{f.equipo}</td>
              <td>{f.nacionalidad}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => {
                    setEditando(f);
                    setForm({
                      nombre: f.nombre,
                      apellido: f.apellido,
                      edad: f.edad,
                      posicion: f.posicion,
                      equipo: f.equipo,
                      nacionalidad: f.nacionalidad,
                    });
                    setShowModal(true);
                  }}
                >
                  <FaEdit />
                </Button>{" "}
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => eliminarFutbolista(f.id)}
                >
                  <FaTrash />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editando ? "Editar Futbolista" : "Nuevo Futbolista"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Control className="mb-2" placeholder="Nombre" name="nombre" value={form.nombre} onChange={handleChange} />
            <Form.Control className="mb-2" placeholder="Apellido" name="apellido" value={form.apellido} onChange={handleChange} />
            <Form.Control className="mb-2" type="number" placeholder="Edad" name="edad" value={form.edad} onChange={handleChange} />
            <Form.Select className="mb-2" name="posicion" value={form.posicion} onChange={handleChange}>
              <option value="">Seleccionar posición</option>
              <option value="Portero">Portero</option>
              <option value="Defensa">Defensa</option>
              <option value="Mediocampista">Mediocampista</option>
              <option value="Delantero">Delantero</option>
            </Form.Select>
            <Form.Control className="mb-2" placeholder="Equipo" name="equipo" value={form.equipo} onChange={handleChange} />
            <Form.Control className="mb-2" placeholder="Nacionalidad" name="nacionalidad" value={form.nacionalidad} onChange={handleChange} />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancelar</Button>
          <Button variant="primary" onClick={guardarFutbolista}>Guardar</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ListaFutbolistas;
