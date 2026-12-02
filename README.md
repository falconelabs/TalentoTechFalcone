# Walter Vega Joyas

Sitio web desarrollado para presentar y ofrecer productos de joyería, con una navegación sencilla y funcionalidades interactivas para mejorar la experiencia del usuario.

## Descripción del proyecto

Walter Vega Joyas es un sitio web que permite conocer la marca, explorar diferentes categorías de productos y consultar información útil para elegir el talle correcto de un anillo.

El proyecto fue desarrollado como parte de un trabajo práctico, aplicando conocimientos de desarrollo web frontend.

## Tecnologías utilizadas

- **HTML5:** estructura y contenido de las páginas.
- **CSS3:** diseño, estilos y adaptación visual.
- **JavaScript:** funcionalidades e interactividad.
- **LocalStorage:** almacenamiento local de los productos del carrito.
- **Git y GitHub:** control de versiones y publicación del código fuente.

## Funcionalidades

- Página de inicio con presentación del sitio.
- Sección institucional: ¿Quiénes somos?
- Catálogo de productos organizado por categorías:
  - Anillos.
  - Dijes.
  - Cadenas.
  - Pulseras.
- Carrito de compras lateral que permite:
  - Agregar productos.
  - Aumentar y disminuir cantidades.
  - Eliminar productos al llegar a cantidad cero.
  - Calcular el total de la compra.
  - Conservar los productos mediante LocalStorage.
- Formulario de contacto con validación de campos.
- Calculadora de talles de anillos por diámetro y circunferencia.
- Videos locales para explicar cómo calcular los talles.

## Estructura del proyecto

- `index.html`: página principal.
- `quienes.html`: información institucional y formulario de contacto.
- `productos.html`: catálogo y carrito de compras.
- `medidas.html`: calculadora de talles.
- `style.css`: estilos generales del sitio.
- `script.js`: funciones e interacciones.
- `img/`: imágenes y recursos gráficos.
- `videos/`: videos utilizados en el sitio.

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir el archivo `index.html` en un navegador web.
4. Navegar por las diferentes secciones y probar sus funcionalidades.

No requiere instalación de dependencias ni configuración de un servidor backend.

## Consideraciones

El carrito utiliza LocalStorage para conservar los productos en el navegador. El formulario de contacto realiza validaciones en JavaScript y simula la confirmación del envío; no realiza un envío real de mensajes.

El proyecto corresponde a una implementación frontend y no incluye procesamiento de pagos ni gestión de pedidos mediante un servidor.

## Autoría

**Falcone Labs - Falcone Dupuy Elisa M.&#x20;**

Proyecto desarrollado como trabajo práctico de Talento Tech.
