document.addEventListener("DOMContentLoaded", () => {
  const nombre = prompt("Ingrese su nombre");
  const email = prompt("Ingrese su email");
  const contraseña = prompt("Ingrese su contraseña (al menos 8 caracteres)");

  let errores = [];

  if (nombre.trim() === "") {
    errores.push("❌ Error: El campo 'nombre' no puede estar vacío.");
  }

  if (email.trim() === "" || !email.includes("@")) {
  errores.push("❌ Error: El campo email no fue completado o no es un email válido.");
  }

  if (contraseña.trim() === "") {
    errores.push("❌ Error: El campo 'contraseña' no puede estar vacío.");
  } else if (contraseña.length < 8) {
    errores.push("❌ Error: La contraseña debe tener al menos 8 caracteres.");
  }

  if (errores.length > 0) {
    console.log("Se encontraron los siguientes errores:");
    errores.forEach((e) => console.log(e));
  } else {
    console.log(`✅ Registro exitoso. ¡Bienvenido, ${nombre}!`);
  }
});
