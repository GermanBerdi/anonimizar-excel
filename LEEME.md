# Anonimizar Excel

[Read in English](README.md)

Aplicación web que anonimiza extractos bancarios en Excel: eliges un `.xls` descargado de tu banco, pulsas "Anonimizar" y descargas una copia en la que los datos sensibles (DNI, números de cuenta, IBAN/CBU, números de tarjeta y similares) quedan ocultos. Esa copia anonimizada se puede compartir, por ejemplo con un asistente de IA, para hacer preguntas sobre los movimientos sin exponer datos personales.

## Estado

Fase inicial: solo el esqueleto del proyecto. Todavía no hay nada implementado.

## Estructura

- `backend/`: API (Node.js, Express, TypeScript)
- `frontend/`: interfaz web (React, Vite, Tailwind CSS, TypeScript)

Ejecuta cada comando `npm` desde dentro de `backend/` o `frontend/`.

## Privacidad

Los archivos reales del banco nunca se suben al repositorio. Guárdalos en `excels/`, que está en el `.gitignore`.
