// ============================================
//  EJERCICIO 1: Clasificar Edades
//  Recibe un array de edades y devuelve un objeto
//  con la cantidad de menores (<18), adultos (18-64)
//  y seniors (65+).
// ============================================

function clasificarEdades(edades) {
  // ╔══════════════════════════════╗
  // ║   ESCRIBE TU CÓDIGO AQUÍ     ║
  // ╚══════════════════════════════╝
}

// --- Test runner (NO TOCAR) ---
(() => {
  const deepEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  const tests = [
    {
      input: [12, 25, 70, 8, 45, 67],
      expected: { menores: 2, adultos: 2, seniors: 2 },
      label: "Mezcla de edades variadas",
    },
    {
      input: [5, 15, 30],
      expected: { menores: 2, adultos: 1, seniors: 0 },
      label: "Mayoría menores",
    },
    {
      input: [65, 72, 80, 18],
      expected: { menores: 0, adultos: 1, seniors: 3 },
      label: "Mayoría seniors",
    },
  ];

  let passed = 0;

  console.group("Ejercicio 1: Clasificar Edades");

  tests.forEach((t, i) => {
    const result = clasificarEdades(t.input);
    if (deepEqual(result, t.expected)) {
      passed++;
      console.log(`✅ Test ${i + 1}: ${t.label}`);
    } else {
      console.log(
        `❌ Test ${i + 1}: ${t.label} — Esperado: ${JSON.stringify(t.expected)} — Recibido: ${JSON.stringify(result)}`
      );
    }
  });

  console.log(`${passed}/${tests.length} tests pasaron`);
  console.groupEnd();
})();
