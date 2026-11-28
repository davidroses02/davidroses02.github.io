# davidroses02.github.io

Portfolio personal de David Rosas, analista SOC N2 y especialista SIEM.
Publicado en https://davidroses02.github.io con GitHub Pages.

HTML, CSS y JavaScript sin frameworks ni paso de compilación.

## Estructura

```text
index.html            # la página
principal.html        # redirección desde la URL del portfolio de 2022
data/projects.json    # lista de proyectos (lo único que hay que tocar para añadir uno)
assets/css/styles.css
assets/js/main.js     # lee projects.json y pinta la sección de proyectos
assets/img/favicon.svg
```

## Verlo en local

`main.js` carga `data/projects.json` con `fetch`, y eso no funciona abriendo el
fichero con doble clic (`file://`). Hay que servirlo:

```bash
python -m http.server 8000
# y abrir http://localhost:8000
```

o con la extensión Live Server de VS Code.

## Añadir o actualizar un proyecto

Edita `data/projects.json`:

- `status`: `planificado`, `en-desarrollo` o `publicado`.
- `demo`: URL de la demo, por ejemplo `https://davidroses02.github.io/radar-kev/`. Con `null` no se muestra el enlace.
- `repo`: URL del repositorio. Con `null` no se muestra el enlace.

## Demos de cada proyecto

Cada proyecto vive en su propio repositorio. Si ese repositorio activa GitHub
Pages (*Settings → Pages*), se publica automáticamente en
`https://davidroses02.github.io/<nombre-del-repo>/`. El nombre del repositorio
es la ruta y distingue mayúsculas.

GitHub Pages solo sirve ficheros estáticos: no ejecuta Python. La demo pública
de cada proyecto tiene que funcionar sin backend (por ejemplo, con los datos
exportados a JSON).
