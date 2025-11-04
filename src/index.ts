/**
 * Proyecto de Programación Funcional con TypeScript
 * Terminal Interactiva - Teoría de la Computación
 */

import * as readlineSync from 'readline-sync';
import { runProblem1 } from './problems/problem2';
import { runProblem2 } from './problems/problem3';
import { runProblem3 } from './problems/problem4';

/**
 * Limpia la consola
 */
const clearConsole = (): void => {
  console.clear();
};

/**
 * Muestra el menú principal
 */
const showMainMenu = (): void => {
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║   PROGRAMACIÓN FUNCIONAL - TEORÍA DE LA COMPUTACIÓN    ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  console.log('\nMenú de Problemas:\n');
  console.log('  1. Ordenar lista de diccionarios por key');
  console.log('  2. Calcular matriz transpuesta');
  console.log('  3. Eliminar elementos de una lista');
  console.log('  0. Salir');
  console.log('\n────────────────────────────────────────────────────────');
};

/**
 * Función principal del programa
 */
const main = (): void => {
  let running = true;
  
  while (running) {
    clearConsole();
    showMainMenu();
    
    const choice = readlineSync.question('\nSeleccione un problema (0-3): ');
    
    switch (choice) {
      case '1':
        clearConsole();
        runProblem1(readlineSync);
        break;
        
      case '2':
        clearConsole();
        runProblem2(readlineSync);
        break;
        
      case '3':
        clearConsole();
        runProblem3(readlineSync);
        break;
        
      case '0':
        console.log('\n¡Hasta luego! 👋\n');
        running = false;
        break;
        
      default:
        console.log('\n❌ Opcion inválida. Por favor, seleccione una opcion válida.');
        readlineSync.question('\nPresione Enter para continuar...');
    }
  }
};

// Iniciar el programa
main();
