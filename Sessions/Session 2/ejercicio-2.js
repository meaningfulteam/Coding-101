// ============================================
//  EJERCICIO 2: Calcular Total del Carrito
//  Recibe un array de objetos con { nombre, precio, cantidad }
//  y devuelve el total a pagar (precio × cantidad de cada producto).
// ============================================

function calcularTotal(carrito) {
  // ╔═════════════════════════════╗
  // ║   ESCRIBE TU CÓDIGO AQUÍ    ║
  // ╚═════════════════════════════╝
}

// --- Test runner (NO TOCAR) ---
(() => {
  const tests = [
    {
      input: [
        { nombre: "Laptop", precio: 200, cantidad: 2 },
        { nombre: "Mouse", precio: 25, cantidad: 1 },
        { nombre: "Teclado", precio: 43, cantidad: 1 },
      ],
      expected: 468,
      label: "Laptop + Mouse + Teclado",
    },
    {
      input: [{ nombre: "Cables", precio: 20, cantidad: 3 }],
      expected: 60,
      label: "Cables ×3",
    },
    {
      input: [{ nombre: "Monitor", precio: 250, cantidad: 2 }],
      expected: 500,
      label: "Monitor ×2",
    },
  ];

  let passed = 0;

  console.group("Ejercicio 2: Calcular Total del Carrito");

  tests.forEach((t, i) => {
    const result = calcularTotal(t.input);
    if (result === t.expected) {
      passed++;
      console.log(`✅ Test ${i + 1}: ${t.label}`);
    } else {
      console.log(`❌ Test ${i + 1}: ${t.label} — Esperado: ${t.expected} — Recibido: ${result}`);
    }
  });

  console.log(`${passed}/${tests.length} tests pasaron`);
  console.groupEnd();
})();
