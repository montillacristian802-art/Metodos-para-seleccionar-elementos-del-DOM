// 1. Encontrar un elemento específico
let titulo = document.getElementById("titulo");
console.log(titulo);


// 2. Encontrar varios elementos
let productos = document.querySelectorAll(".producto");
console.log(productos);


// 3. Encontrar elementos por clase
let destacados = document.getElementsByClassName("destacado");
console.log(destacados);


// 4. Encontrar elementos por etiqueta
let nombres = document.getElementsByTagName("h2");
console.log(nombres);


// 5. Selección más específica utilizando selectores
let precioCelular = document.querySelector(".destacado .precio");
console.log(precioCelular);