# petalia · clínica veterinaria

Frase principal: **pequeñas huellas, grandes historias**.

## Cómo abrir

Abre `index.html` directamente en el navegador. No necesita servidor.

## Estructura

```
index.html          portada: servicios en tarjetas y accesos
perfil.html         mi perfil, punto de partida de los registros
servicios.html      tabla de servicios y modal
animales.html       tabla de animales y modal
registro.html       registro de animales con búsqueda y filtro
css/estilos.css     estilos propios
js/efectos.js       revelados, parallax y animaciones
js/registro.js      alta, baja y filtro de animales (localStorage)
bootstrap/          Bootstrap 5.3.3 local
img/                logo y fotografías
fonts/              tipografías locales
```

## Recorrido

1. En la portada, **registrarse** abre el modal *crear cuenta* y vuelve a la portada.
2. **Iniciar sesión** → *entrar* lleva a `perfil.html`.
3. Desde mi perfil, **registro de servicios** abre `servicios.html`; el botón **+ agregar servicio** abre su modal.
4. Desde mi perfil, **registro de animales** abre `animales.html`; el botón **+ agregar animal** abre su modal.
5. `registro.html` permite agregar y quitar animales; los datos se guardan en el navegador.

## Entrega

`petalia_clinica_veterinaria.zip` contiene los HTML, `css/`, `js/`, `bootstrap/`, `img/` y `fonts/`.
Este archivo de instrucciones no forma parte del ZIP.

Las tipografías se cargan desde Google Fonts; si no hay conexión, se usa la fuente del sistema.
