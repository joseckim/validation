# Validacion de formulario

Proyecto sencillo de un formulario hecho para practicar HTML, CSS y JavaScript.
El formulario revisa los datos mientras se escriben y muestra un aviso si algo esta mal.

## Diseño de baja fidelidad

Este es un boceto inicial de como se organiza el formulario:

![Boceto de baja fidelidad](wireframe-formulario.svg)

## Como usarlo

1. Abre el archivo `index.html` en un navegador.
2. Completa todos los campos.
3. Corrige los avisos que aparezcan.
4. Pulsa **Enviar** cuando el boton este activo.

No hace falta instalar programas ni dependencias.

## Ejemplo de datos validos

- Usuario: `usuario1`
- Correo: `usuario@correo.com`
- Pais: `España`
- Telefono: `612 345 678`
- Contrasena: `Clave123`

## Validaciones

- El usuario debe tener entre 6 y 15 caracteres, una minuscula y un numero.
- El correo debe tener un formato valido.
- El telefono debe tener entre 6 y 10 digitos.
- La contrasena debe tener entre 8 y 20 caracteres, una mayuscula, una minuscula y un numero.
- La confirmacion debe coincidir con la contrasena.
- Es obligatorio seleccionar un pais.

## Archivos del proyecto

- `index.html`: estructura del formulario.
- `styles.css`: estilos de la pagina.
- `validation.js`: validaciones y funcionamiento del formulario.
- `wireframe-formulario.svg`: boceto de baja fidelidad.

## Nota

El envio es una simulacion local. Solo muestra un mensaje de confirmacion y no guarda los datos.

## Autor

Realizado por [Joseckim](https://github.com/joseckim).
