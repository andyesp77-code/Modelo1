const saludo = "Bienvenido a la página";
//entrada de datos
let nombre = prompt("¿Cuál es tu nombre?");
alert("Hola, " + nombre + ". " + saludo);

//prompt siempre devuelve string
let edad = parseInt(prompt("¿Cuál es tu edad?"));
let diferencia = 2026 - edad;
confirm("Naciste en " + diferencia + ". ¿Es correcto?");

