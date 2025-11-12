import { Circle } from "./shapes/circle.js";
import { Triangle } from "./shapes/triangle.js";


const circle =  new Circle(2);
console.log(circle.area());

const triangle =  new Triangle(2,5);
console.log(triangle.area());

const p = document.querySelector('p');
console.log(p?.textContent);

// document.querySelector('p') Para Capturar por la Etiqueta
//document.querySelector('.resultado') Para Capturar por la class
// document.querySelector('#result') para capturar por el id
const figure : HTMLHeadingElement = document.querySelector('p') as HTMLHeadingElement;


