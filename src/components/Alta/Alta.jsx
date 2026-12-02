import { useState } from "react";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const formularioVacio = { nombre: "", imagen: "", precio: "" };

export const Alta = () => {
  const [form, setForm] = useState(formularioVacio);
  const [mensaje, setMensaje] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const db = getFirestore();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);
    setEnviando(true);

    try {
      await addDoc(collection(db, "Productos"), {
        nombre: form.nombre.trim(),
        imagen: form.imagen.trim(),
        precio: Number(form.precio),
      });
      setMensaje("Producto agregado correctamente");
      setForm(formularioVacio);
    } catch (error) {
      console.error("Error al agregar el producto:", error);
      setMensaje("No se pudo agregar el producto");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section>
      <h2 className="letras">Alta de productos</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" type="text" value={form.nombre} onChange={handleChange} required/>
        <label htmlFor="imagen">URL de la imagen</label>
        <input id="imagen" name="imagen" type="text" value={form.imagen} onChange={handleChange} required/>
        <label htmlFor="precio">Precio</label>
        <input id="precio" name="precio" type="number" min="0" step="0.01" value={form.precio} onChange={handleChange} required/>

        <button type="submit" disabled={enviando}>
          {enviando ? "Guardando..." : "Agregar producto"}
        </button>
        {mensaje && <p>{mensaje}</p>}
      </form>
    </section>
  );
};