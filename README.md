# Proyecto de Programación Funcional

Proyecto de Teoría de la Computación - Noviembre 2025

Este proyecto implementa soluciones a problemas de programación funcional usando TypeScript y funciones lambda (arrow functions).

[![Explicación del Proyecto](https://img.youtube.com/vi/6OV4rHEPsB0/0.jpg)](https://youtu.be/6OV4rHEPsB0)

## Problemas Implementados

### ✅ Problema 1: Ordenar Lista de Diccionarios
Ordena una lista de diccionarios con respecto a un key indicado, usando funciones lambda.

**Ejemplo:**
```javascript
// Lista original
[
  {'make': 'Nokia', 'model': 216, 'color': 'Black'},
  {'make': 'Mi Max', 'model': 2, 'color': 'Gold'},
  {'make': 'Samsung', 'model': 7, 'color': 'Blue'}
]

// Ordenado por 'model'
[
  {'make': 'Mi Max', 'model': 2, 'color': 'Gold'},
  {'make': 'Samsung', 'model': 7, 'color': 'Blue'},
  {'make': 'Nokia', 'model': 216, 'color': 'Black'}
]
```

### ✅ Problema 2: Matriz Transpuesta
Calcula la matriz transpuesta XT usando funciones lambda.

**Ejemplo:**
```javascript
// Matriz original
[
  [1, 2, 3],
  [4, 5, 6]
]

// Matriz transpuesta
[
  [1, 4],
  [2, 5],
  [3, 6]
]
```

### ✅ Problema 3: Eliminar Elementos de Lista
Elimina elementos indicados de una lista usando funciones lambda.

**Ejemplo:**
```javascript
// Lista original
['rojo', 'verde', 'azul', 'amarillo', 'gris', 'blanco', 'negro']

// Elementos a eliminar
['amarillo', 'cafe', 'blanco']

// Lista resultante
['rojo', 'verde', 'azul', 'gris', 'negro']
```

## Instalación

1. Instalar las dependencias:
```bash
npm install
```

## Uso

### Modo desarrollo (con ts-node):
```bash
npm run dev
```

## Estructura del Proyecto

```
functional-programming/
├── src/
│   ├── index.ts              # Punto de entrada y menú principal
│   └── problems/
│       ├── problem1.ts       # Problema 1: Ordenar diccionarios
│       ├── problem2.ts       # Problema 2: Matriz transpuesta
│       └── problem3.ts       # Problema 3: Eliminar elementos
├── dist/                     # Archivos compilados
├── package.json
├── tsconfig.json
└── README.md
```

## Tecnologías Utilizadas

- **TypeScript**: Lenguaje de programación
- **Node.js**: Runtime de JavaScript
- **readline-sync**: Librería para entrada interactiva en terminal
- **ts-node**: Ejecutor de TypeScript para desarrollo

## Funciones Lambda

Este proyecto utiliza funciones lambda (arrow functions) de JavaScript/TypeScript para implementar operaciones funcionales. Las funciones lambda permiten escribir código conciso y expresivo, facilitando el uso de funciones de orden superior como `map`, `filter`, `sort` y `reduce`. Cada problema demuestra una aplicación práctica de estas funciones en la resolución de algoritmos comunes.
