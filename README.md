# Validacion de formulario

Este es un formulario sencillo hecho con HTML, CSS y JavaScript.
Sirve para practicar la validacion de datos.

## Como probarlo en local

Abre el archivo `index.html` en el navegador y completa todos los campos.
Cuando los datos sean correctos, se activara el boton **Enviar**.

## Publicarlo en GitHub Pages

Este proyecto funciona como una pagina estatica porque solo usa HTML, CSS y JavaScript.

1. Sube los archivos del proyecto a un repositorio de GitHub.
2. En el repositorio, entra en **Settings > Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Elige la rama `main` y la carpeta `/ (root)`.
5. Pulsa **Save** y espera unos segundos.

GitHub mostrara un enlace parecido a este:

`https://tu-usuario.github.io/nombre-del-repositorio/`

La pagina se abrira automaticamente porque el archivo principal se llama `index.html`.

## Reglas principales

- El usuario debe tener entre 6 y 15 caracteres, una minuscula y un numero.
- El correo debe tener un formato valido.
- La contrasena debe tener entre 8 y 20 caracteres, una mayuscula, una minuscula y un numero.
- La confirmacion debe coincidir con la contrasena.
- Hay que seleccionar un pais.
- El telefono debe tener entre 6 y 10 digitos.

## Archivos

- `index.html`: contiene el formulario.
- `styles.css`: contiene los estilos.
- `validation.js`: contiene la validacion.

El proyecto no necesita instalar nada. El envio solo muestra un mensaje y no guarda los datos en un servidor.
