---
name: brand
description: Identidad de la app — colores, tipografía, tono de voz, reglas de uso y lo que nunca se hace. Consúltala al construir o retocar interfaz, al escribir textos visibles (botones, mensajes, correos, errores) y en /design-pass.
---

# Marca

> Estado: **sin rellenar**. Se completa a partir del design system de Claude Design en el primer /design-pass (o al importar el handoff). Mientras diga "sin rellenar", usa los tokens de `src/app/globals.css` y un tono neutro y claro.

## Producto
- Nombre: 
- Para quién: 
- Promesa en una frase: 

## Tokens
La fuente de verdad son las variables de `src/app/globals.css`. Aquí solo su intención:
- Primario: — uso: 
- Superficies y bordes: 
- Estados (éxito, aviso, error): 
- Tipografía (títulos / texto / números): 
- Radio y sombras: 

## Tono de voz
- Tratamiento (tú / usted): 
- Estilo: 
- Ejemplos buenos: 
- Ejemplos a evitar: 

## Reglas
- 

## Nunca
- Colores, tamaños o radios fuera de los tokens.
- Textos de relleno ("Lorem ipsum", "Click here") en pantallas entregadas.
- Cara de IA: emojis como iconos (usa SVG del mismo grosor), la misma tarjeta repetida en cada sección, frases genéricas ("lleva tu negocio al siguiente nivel"), degradados morado-azul sin motivo, todo centrado y del mismo tamaño, movimiento que no cuenta nada.
- Prueba final: si cambias el nombre del producto por otro y nada más se nota, todavía es genérico. Usa datos, nombres y ejemplos concretos de este negocio.

## Vitrina
Para portadas, landings y presentaciones: `src/components/showcase` (dispositivos con pantalla HTML real y movimiento con medida).
