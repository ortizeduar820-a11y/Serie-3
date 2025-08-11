function mostrarFormulario() {
  const opcion = document.getElementById('opciones').value;
  const contenedor = document.getElementById('formulario');
  const resultado = document.getElementById('resultado');
  resultado.innerHTML = "";

  let html = "";

  switch(opcion) {
    case 'cuadrado':
      html = `
        <h2>Cuadrado</h2>
        <label>Lado:</label>
        <input type="number" id="lado">
        <button onclick="calcularCuadrado()">Calcular</button>
      `;
      break;
    case 'rectangulo':
      html = `
        <h2>Rectángulo</h2>
        <label>Base:</label>
        <input type="number" id="base">
        <label>Altura:</label>
        <input type="number" id="altura">
        <button onclick="calcularRectangulo()">Calcular</button>
      `;
      break;
    case 'triangulo':
      html = `
        <h2>Triángulo</h2>
        <label>Base:</label>
        <input type="number" id="base">
        <label>Altura:</label>
        <input type="number" id="altura">
        <button onclick="calcularTriangulo()">Calcular</button>
      `;
      break;
    case 'esfera':
      html = `
        <h2>Esfera</h2>
        <label>Radio:</label>
        <input type="number" id="radio">
        <button onclick="calcularEsfera()">Calcular</button>
      `;
      break;
    case 'vector':
      html = `
        <h2>Vector Inverso</h2>
        <label>Ingrese 10 números separados por coma:</label>
        <input type="text" id="numeros">
        <button onclick="invertirVector()">Invertir</button>
      `;
      break;
  }

  contenedor.innerHTML = html;
}

function calcularCuadrado() {
  const lado = parseFloat(document.getElementById('lado').value);
  const area = lado * lado;
  const perimetro = lado * 4;
  document.getElementById('resultado').innerText = `Área: ${area}, Perímetro: ${perimetro}`;
}

function calcularRectangulo() {
  const base = parseFloat(document.getElementById('base').value);
  const altura = parseFloat(document.getElementById('altura').value);
  const area = base * altura;
  const perimetro = 2 * (base + altura);
  document.getElementById('resultado').innerText = `Área: ${area}, Perímetro: ${perimetro}`;
}

function calcularTriangulo() {
  const base = parseFloat(document.getElementById('base').value);
  const altura = parseFloat(document.getElementById('altura').value);
  const area = (base * altura) / 2;
  document.getElementById('resultado').innerText = `Área: ${area}`;
}

function calcularEsfera() {
  const radio = parseFloat(document.getElementById('radio').value);
  const pi = 3.1416;
  const area = 4 * pi * Math.pow(radio, 2);
  document.getElementById('resultado').innerText = `Área: ${area.toFixed(2)}`;
}

function invertirVector() {
  const numeros = document.getElementById('numeros').value.split(",").map(num => parseFloat(num.trim()));
  if (numeros.length !== 10) {
    document.getElementById('resultado').innerText = "Por favor, ingresa exactamente 10 números.";
    return;
  }
  const invertido = numeros.reverse();
  document.getElementById('resultado').innerText = `Vector invertido: ${invertido.join(", ")}`;
}
