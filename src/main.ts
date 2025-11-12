import { Circle } from "./shapes/circle.js";
import { Rectangle } from "./shapes/rectangle.js";
import { Triangle } from "./shapes/triangle.js";

document.addEventListener("DOMContentLoaded", () => {
  const shapeSelect = document.getElementById("shape") as HTMLSelectElement;
  const inputsContainer = document.getElementById("inputs") as HTMLElement;
  const btn = document.getElementById("btnCalcular") as HTMLButtonElement;
  const result = document.getElementById("result") as HTMLElement;

  const renderInputs = () => {
    const shape = shapeSelect.value;
    inputsContainer.innerHTML = "";

    switch (shape) {
      case "Circle":
        inputsContainer.innerHTML = `
          <label>Radio:</label>
          <input type="number" id="radius" step="0.1" />
        `;
        break;

      case "Rectangle":
        inputsContainer.innerHTML = `
          <label>Ancho:</label>
          <input type="number" id="width" step="0.1" />
          <label>Alto:</label>
          <input type="number" id="height" step="0.1" />
        `;
        break;

      case "Triangle":
        inputsContainer.innerHTML = `
          <label>Base:</label>
          <input type="number" id="base" step="0.1" />
          <label>Altura:</label>
          <input type="number" id="height" step="0.1" />
        `;
        break;
    }
  };

  // Render inicial
  renderInputs();
  shapeSelect.addEventListener("change", renderInputs);

  btn.addEventListener("click", () => {
    const shape = shapeSelect.value;
    let area = 0;

    try {
      switch (shape) {
        case "Circle": {
          const r = parseFloat((document.getElementById("radius") as HTMLInputElement).value);
          area = new Circle(r).area();
          break;
        }
        case "Rectangle": {
          const w = parseFloat((document.getElementById("width") as HTMLInputElement).value);
          const h = parseFloat((document.getElementById("height") as HTMLInputElement).value);
          area = new Rectangle(w, h).area();
          break;
        }
        case "Triangle": {
          const b = parseFloat((document.getElementById("base") as HTMLInputElement).value);
          const h = parseFloat((document.getElementById("height") as HTMLInputElement).value);
          area = new Triangle(b, h).area();
          break;
        }
      }

      result.textContent = `Área del ${shape.toLowerCase()}: ${area.toFixed(2)} unidades²`;
    } catch (error) {
      result.textContent = "Error en los datos ingresados.";
    }
  });
});

