/**
 * Problema 4: Eliminar elementos indicados de una lista usando funciones lambda
 */

/**
 * Elimina elementos específicos de una lista usando funciones lambda
 * @param originalList - Lista original de elementos
 * @param elementsToRemove - Lista de elementos a eliminar
 * @returns Nueva lista sin los elementos indicados
 */
export const removeElements = <T>(originalList: T[], elementsToRemove: T[]): T[] => {
  // Usar filter con función lambda para mantener solo elementos que NO estén en elementsToRemove
  return originalList.filter((item) => !elementsToRemove.includes(item));
};

/**
 * Función alternativa usando reduce con lambda
 */
export const removeElementsWithReduce = <T>(originalList: T[], elementsToRemove: T[]): T[] => {
  // Crear un Set para búsqueda más eficiente O(1)
  const toRemoveSet = new Set(elementsToRemove);
  
  // Usar reduce con lambda para construir la nueva lista
  return originalList.reduce((acc: T[], current: T) => {
    // Lambda que decide si agregar el elemento al acumulador
    return !toRemoveSet.has(current) ? [...acc, current] : acc;
  }, []);
};

/**
 * Imprime una lista con formato
 */
const printList = (list: string[], name: string): void => {
  console.log(`\n${name}:`);
  console.log(`[${list.map(item => `'${item}'`).join(', ')}]`);
};

/**
 * Ejecuta el problema 3 con datos de ejemplo
 */
export const runProblem3 = (readlineSync: any): void => {
  console.log('\n=== PROBLEMA 3: Eliminar Elementos de Lista ===\n');
  
  // Datos de ejemplo del problema
  const exampleList = ['rojo', 'verde', 'azul', 'amarillo', 'gris', 'blanco', 'negro'];
  const exampleToRemove = ['amarillo', 'cafe', 'blanco'];
  
  console.log('Ejemplo del problema:');
  printList(exampleList, 'Lista Original');
  printList(exampleToRemove, 'Elementos a Borrar');
  
  const result = removeElements(exampleList, exampleToRemove);
  printList(result, 'Lista Resultante');
  
  console.log('\nNota: "cafe" no estaba en la lista original, se ignora.');
  
  // Menú de opciones
  console.log('\n────────────────────────────────────────');
  console.log('Opciones:');
  console.log('1. Usar ejemplo de colores');
  console.log('2. Ingresar lista personalizada');
  console.log('3. Ejemplo con números');
  
  const option = readlineSync.question('\nSeleccione una opcion (1-3): ');
  
  switch (option) {
    case '1':
      // Ya se mostró el ejemplo
      console.log('\n✓ Ejemplo mostrado arriba');
      break;
      
    case '2':
      console.log('\n--- Ingresar lista personalizada ---');
      
      // Ingresar lista original
      const inputList: string[] = readlineSync.question('\nIngrese la lista original (separada por comas):\n> ')
        .split(',')
        .map((item: string) => item.trim());
      
      printList(inputList, 'Lista Ingresada');
      
      // Ingresar elementos a borrar
      const inputToRemove: string[] = readlineSync.question('\nIngrese elementos a borrar (separados por comas):\n> ')
        .split(',')
        .map((item: string) => item.trim());
      
      printList(inputToRemove, 'Elementos a Borrar');
      
      const customResult = removeElements(inputList, inputToRemove);
      printList(customResult, 'Lista Resultante');
      
      // Mostrar estadísticas
      console.log('\n--- Estadísticas ---');
      console.log(`Elementos originales: ${inputList.length}`);
      console.log(`Elementos a borrar solicitados: ${inputToRemove.length}`);
      console.log(`Elementos eliminados: ${inputList.length - customResult.length}`);
      console.log(`Elementos restantes: ${customResult.length}`);
      break;
      
    case '3':
      // Ejemplo con números
      const numberList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      const numbersToRemove = [2, 4, 6, 8, 11, 12];
      
      console.log('\n--- Ejemplo con números ---');
      console.log(`\nLista Original: [${numberList.join(', ')}]`);
      console.log(`Números a Borrar: [${numbersToRemove.join(', ')}]`);
      
      const numberResult = removeElements(numberList, numbersToRemove);
      console.log(`Lista Resultante: [${numberResult.join(', ')}]`);
      
      console.log('\nNota: Los números 11 y 12 no estaban en la lista original.');
      break;
      
    case '4':
      console.log('\n--- Comparación de Métodos ---');
      
      const testList = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
      const testRemove = ['b', 'd', 'f', 'x', 'y'];
      
      printList(testList, 'Lista de Prueba');
      printList(testRemove, 'Elementos a Borrar');
      
      // Método 1: filter
      console.log('\n1️⃣  Método con filter():');
      console.time('Filter');
      const resultFilter = removeElements(testList, testRemove);
      console.timeEnd('Filter');
      printList(resultFilter, 'Resultado');
      
      // Método 2: reduce
      console.log('\n2️⃣  Método con reduce():');
      console.time('Reduce');
      const resultReduce = removeElementsWithReduce(testList, testRemove);
      console.timeEnd('Reduce');
      printList(resultReduce, 'Resultado');
      
      console.log('\n✓ Ambos métodos producen el mismo resultado');
      console.log('✓ filter() es más conciso y legible');
      console.log('✓ reduce() con Set es más eficiente para listas grandes');
      break;
      
    case '5':
      console.log('\n--- Explicación de Funciones Lambda ---');
      console.log('\n1️⃣  Método con filter():');
      console.log('   originalList.filter((item) => !elementsToRemove.includes(item))');
      console.log('\n   La función lambda: (item) => !elementsToRemove.includes(item)');
      console.log('   - Recibe cada elemento de la lista original');
      console.log('   - Retorna true si el elemento NO está en elementsToRemove');
      console.log('   - filter() mantiene solo los elementos donde la lambda retorna true\n');
      
      console.log('2️⃣  Método con reduce():');
      console.log('   originalList.reduce((acc, current) => ');
      console.log('     !toRemoveSet.has(current) ? [...acc, current] : acc, [])');
      console.log('\n   La función lambda: (acc, current) => ...');
      console.log('   - acc: acumulador (lista resultante en construcción)');
      console.log('   - current: elemento actual siendo evaluado');
      console.log('   - Si current NO está en el Set, se agrega al acumulador');
      console.log('   - Si está en el Set, se retorna el acumulador sin cambios\n');
      
      console.log('3️⃣  Ventajas de usar lambdas:');
      console.log('   ✓ Código más conciso y expresivo');
      console.log('   ✓ Funciones puras sin efectos secundarios');
      console.log('   ✓ Fácil de encadenar con otras operaciones');
      console.log('   ✓ Paradigma funcional vs imperativo\n');
      
      console.log('4️⃣  Comparación con código imperativo:');
      console.log('   // Forma imperativa (NO funcional)');
      console.log('   const result = [];');
      console.log('   for (let item of originalList) {');
      console.log('     if (!elementsToRemove.includes(item)) {');
      console.log('       result.push(item);');
      console.log('     }');
      console.log('   }');
      console.log('\n   // Forma funcional con lambda (MÁS ELEGANTE)');
      console.log('   const result = originalList.filter(');
      console.log('     (item) => !elementsToRemove.includes(item)');
      console.log('   );');
      break;
      
    default:
      console.log('\nOpción inválida. Usando ejemplo de colores.');
  }
  
  console.log('\n--- Resumen ---');
  console.log('✓ Se utilizan funciones lambda para filtrar elementos');
  console.log('✓ Elementos no presentes en la lista original se ignoran automáticamente');
  console.log('✓ La lista original no se modifica (inmutabilidad)');
  console.log('✓ Se retorna una nueva lista con los elementos restantes');
  
  readlineSync.question('\nPresione Enter para continuar...');
};
