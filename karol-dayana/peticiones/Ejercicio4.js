// Enunciado 4: (Eliminación lógica y validación de datos)

// Antes de eliminar una publicación, el sistema debe validar si dicha publicación tiene
// comentarios asociados. Si tiene comentarios, no debe eliminarse; de lo contrario, puede
// proceder.

// Requerimientos:
// • Consultar las publicaciones.
// • Consultar los comentarios.
// • Verificar si una publicación específica tiene comentarios.
// • Si no tiene comentarios, ejecutar la eliminación.
// • Validar el resultado mediante una nueva consulta.

// Datos de entrada:
// • ID de la publicación
// • Endpoint de publicaciones (posts)
// • Endpoint de comentarios (comments)

// Datos de salida:
// • Mensaje de resultado:
// o "Publicación eliminada correctamente"
// o "No se puede eliminar la publicación porque tiene comentarios"



// Función para consultar una publicación por ID
const obtenerPublicacion = async (id) => {
  const respuesta = await fetch(`http://localhost:3000/posts/${id}`);
  return respuesta.ok ? await respuesta.json() : null;
};

// Función para consultar comentarios asociados a una publicación
const obtenerComentarios = async (id) => {
  const respuesta = await fetch(`http://localhost:3000/comments?postId=${id}`);
  return respuesta.ok ? await respuesta.json() : [];
};

// Función para verificar si una publicación tiene comentarios
const tieneComentarios = async (id) => {
  const comentarios = await obtenerComentarios(id);
  return comentarios.length > 0;
};

// Función para eliminar una publicación
const eliminarPost = async (id) => {
  const respuesta = await fetch(`http://localhost:3000/posts/${id}`, {
    method: 'DELETE',
  });
  return respuesta.ok;
};

// Función principal que orquesta el proceso
export const eliminarPublicacion = async (id) => {
  // Verificar si la publicación existe
  const publicacion = await obtenerPublicacion(id);
  if (!publicacion) {
    console.log("La publicación no existe");
    return;
  }

  // Validar si tiene comentarios
  const comentariosAsociados = await tieneComentarios(id);
  if (comentariosAsociados) {
    console.log("No se puede eliminar la publicación porque tiene comentarios");
    return;
  }

  // Eliminar publicación
  const eliminada = await eliminarPost(id);
  if (eliminada) {
    // Validar con nueva consulta
    const validacion = await obtenerPublicacion(id);
    if (!validacion) {
      console.log("Publicación eliminada correctamente");
    } else {
      console.log("Error al eliminar la publicación");
    }
  } else {
    console.log("Error en la petición de eliminación");
  }
};
