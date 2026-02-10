import { getPosts, getPostByPostId } from "./enun2.js";

let resultado = await getPosts()
let respuesta = await resultado.map( async (post) => {
  let comentarios = await getPostByPostId(post.id);
  let tiene = (comentarios.length > 0) ? "Si" : "No"
  return {
    "Titulo": post.title,
    "Cantidad Comentarios": comentarios.length,
    "Tiene Comentarios": tiene
  }
})
let data = await Promise.all(respuesta);
console.log(data);