/**
 * Problema 2: Ordenar una lista de diccionarios con respecto a un key indicado
 * usando funciones lambda
 */

interface Dictionary {
  [key: string]: string | number;
}

/**
 * Ordena una lista de diccionarios según un key específico usando una función lambda
 * @param list - Lista de diccionarios a ordenar
 * @param key - Key por el cual ordenar
 * @returns Lista ordenada
 */
export const sortDictionaryList = (list: Dictionary[], key: string): Dictionary[] => {
  // Usando función lambda (arrow function) para ordenar
  return [...list].sort((a, b) => {
    const valueA = a[key];
    const valueB = b[key];
    
    // Comparación numérica o alfabética
    if (typeof valueA === 'number' && typeof valueB === 'number') {
      return valueA - valueB;
    }
    
    return String(valueA).localeCompare(String(valueB));
  });
};

/**
 * Ejecuta el problema 1 con datos de ejemplo
 */
export const runProblem1 = (readlineSync: any): void => {
  console.log('\n=== PROBLEMA 1: Ordenar Lista de Diccionarios ===\n');
  
  // Datos de ejemplo
  const phoneList: Dictionary[] = [
    { make: 'Nokia', model: 216, color: 'Black' },
    { make: 'Mi Max', model: 2, color: 'Gold' },
    { make: 'Samsung', model: 7, color: 'Blue' }
  ];
  
  console.log('Lista original de diccionarios:');
  console.log(JSON.stringify(phoneList, null, 2));
  
  // Menú de opciones para elegir el key
  console.log('\n¿Por qué campo desea ordenar?');
  console.log('1. make (marca)');
  console.log('2. model (modelo)');
  console.log('3. color');
  console.log('4. Usar datos personalizados');
  
  const option = readlineSync.question('\nSeleccione una opcion (1-4): ');
  
  let sortKey: string;
  let dataToSort = phoneList;
  
  if (option === '4') {
    // Permitir al usuario ingresar sus propios datos
    console.log('\n--- Ingresar datos personalizados ---');
    const numItems = parseInt(readlineSync.question('¿Cuántos elementos desea agregar?: '));
    dataToSort = [];
    
    for (let i = 0; i < numItems; i++) {
      console.log(`\nElemento ${i + 1}:`);
      const make = readlineSync.question('  make: ');
      const model = parseInt(readlineSync.question('  model (número): '));
      const color = readlineSync.question('  color: ');
      
      dataToSort.push({ make, model, color });
    }
    
    console.log('\nSus datos ingresados:');
    console.log(JSON.stringify(dataToSort, null, 2));
  }
  
  switch (option) {
    case '1':
      sortKey = 'make';
      break;
    case '2':
      sortKey = 'model';
      break;
    case '3':
      sortKey = 'color';
      break;
    case '4':
      sortKey = readlineSync.question('\nIngrese el nombre del campo por el cual ordenar: ');
      break;
    default:
      console.log('Opción inválida. Usando "model" por defecto.');
      sortKey = 'model';
  }
  
  // Aplicar la función lambda de ordenamiento
  const sortedList = sortDictionaryList(dataToSort, sortKey);
  
  console.log(`\n--- Lista ordenada por "${sortKey}" ---`);
  console.log(JSON.stringify(sortedList, null, 2));
  
  // Explicación de la función lambda utilizada
  console.log('\n--- Explicación ---');
  console.log(`Se utilizó una función lambda (arrow function) en el método sort():`);
  console.log(`(a, b) => { ... } compara los valores del campo "${sortKey}" de cada objeto.`);
  
  readlineSync.question('\nPresione Enter para continuar...');
};
