/**
 * Problema 3: Calcular la matriz transpuesta usando funciones lambda
 */

type Matrix = number[][];

/**
 * Calcula la matriz transpuesta usando funciones lambda
 * @param matrix - Matriz original (lista de listas)
 * @returns Matriz transpuesta
 */
export const transposeMatrix = (matrix: Matrix): Matrix => {
  // Verificar que la matriz no esté vacía
  if (matrix.length === 0 || matrix[0].length === 0) {
    return [];
  }
  
  const rows = matrix.length;
  const cols = matrix[0].length;
  
  // Usar map (función de orden superior con lambda) para crear la transpuesta
  // Por cada columna en la matriz original, crear una fila en la transpuesta
  return Array.from({ length: cols }, (_, colIndex) =>
    // Para cada fila en la matriz original, tomar el elemento en colIndex
    matrix.map((row) => row[colIndex])
  );
};

/**
 * Función alternativa más explícita usando reduce y map
 */
export const transposeMatrixAlternative = (matrix: Matrix): Matrix => {
  if (matrix.length === 0) return [];
  
  // Usando reduce con lambda para construir la transpuesta
  return matrix[0].map((_, colIndex) => 
    matrix.map(row => row[colIndex])
  );
};

/**
 * Imprime una matriz en formato legible
 */
const printMatrix = (matrix: Matrix, name: string): void => {
  console.log(`\n${name}:`);
  console.log('[');
  matrix.forEach((row) => {
    console.log(`  [${row.join(', ')}]`);
  });
  console.log(']');
};

/**
 * Ejecuta el problema 2 con datos de ejemplo
 */
export const runProblem2 = (readlineSync: any): void => {
  console.log('\n=== PROBLEMA 2: Matriz Transpuesta ===\n');
  
  // Matriz de ejemplo del problema
  const exampleMatrix: Matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ];
  
  console.log('Ejemplo del problema:');
  printMatrix(exampleMatrix, 'Matriz Original (X)');
  
  const transposed = transposeMatrix(exampleMatrix);
  printMatrix(transposed, 'Matriz Transpuesta (Xᵀ)');
  
  // Menú de opciones
  console.log('\n────────────────────────────────────────');
  console.log('Opciones:');
  console.log('1. Usar matriz de ejemplo (3x3)');
  console.log('2. Ingresar matriz personalizada');
  console.log('3. Probar con matriz rectangular (3x4)');

  const option = readlineSync.question('\nSeleccione una opcion (1-3): ');

  let matrixToTranspose: Matrix = exampleMatrix;
  
  switch (option) {
    case '1':
      // Ya está usando la matriz de ejemplo
      break;
      
    case '2':
      console.log('\n--- Ingresar matriz personalizada ---');
      const rows = parseInt(readlineSync.question('Número de filas: '));
      const cols = parseInt(readlineSync.question('Número de columnas: '));
      
      matrixToTranspose = [];
      
      for (let i = 0; i < rows; i++) {
        console.log(`\nFila ${i + 1}:`);
        const row: number[] = [];
        
        for (let j = 0; j < cols; j++) {
          const value = parseInt(readlineSync.question(`  Elemento [${i + 1}][${j + 1}]: `));
          row.push(value);
        }
        
        matrixToTranspose.push(row);
      }
      
      console.log('\n--- Matriz ingresada ---');
      printMatrix(matrixToTranspose, 'Matriz Original');
      
      const customTransposed = transposeMatrix(matrixToTranspose);
      printMatrix(customTransposed, 'Matriz Transpuesta');
      break;
      
    case '3':
      // Ejemplo con matriz rectangular
      const rectangularMatrix: Matrix = [
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12]
      ];
      
      console.log('\n--- Ejemplo con matriz rectangular (3x4) ---');
      printMatrix(rectangularMatrix, 'Matriz Original (3x4)');
      
      const rectTransposed = transposeMatrix(rectangularMatrix);
      printMatrix(rectTransposed, 'Matriz Transpuesta (4x3)');
      break;
      
    case '4':
      console.log('\n--- Explicación de la Función Lambda ---');
      console.log('\nSe utilizan funciones lambda (arrow functions) de dos formas:\n');
      console.log('1. Array.from({ length: cols }, (_, colIndex) => ...)');
      console.log('   Crea un array para cada columna de la matriz original\n');
      console.log('2. matrix.map((row) => row[colIndex])');
      console.log('   Para cada fila, extrae el elemento en la posición colIndex\n');
      console.log('Alternativa más concisa:');
      console.log('matrix[0].map((_, colIndex) => matrix.map(row => row[colIndex]))\n');
      console.log('Esta expresión lambda anidada:');
      console.log('- El map externo itera sobre las columnas');
      console.log('- El map interno construye cada fila de la transpuesta');
      break;
      
    default:
      console.log('\nOpción inválida. Usando matriz de ejemplo.');
  }
  
  console.log('\n--- Verificación ---');
  console.log('✓ La transpuesta intercambia filas por columnas');
  console.log('✓ Si la matriz original es MxN, la transpuesta es NxM');
  console.log('✓ Elemento [i][j] de la original → Elemento [j][i] de la transpuesta');
  
  readlineSync.question('\nPresione Enter para continuar...');
};
