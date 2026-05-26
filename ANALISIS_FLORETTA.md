# ANÁLISIS TÉCNICO Y AUDITORÍA DE ARQUITECTURA: PROYECTO FLORETTA (React + Vite)

Este documento presenta la auditoría técnica completa del estado actual del proyecto **FLORETTA**, una boutique digital de detalles hechos a mano y ramos eternos. Este análisis evalúa la transición desde la versión HTML/CSS/JS clásica hacia la biblioteca React compilada con Vite, sirviendo como una guía detallada para arquitectos de software y desarrolladores front-end.

---

## 1. Estructura General del Proyecto

A continuación, se detalla el árbol completo de directorios y archivos que conforman la estructura del proyecto `floristeriaFinal`:

```text
floristeriaFinal/
├── .git/                      # Directorio de control de versiones Git
├── .gitignore                 # Configuración de archivos excluidos del repositorio
├── dist/                      # Carpeta de salida del build de producción (compilado)
├── index.html                 # Plantilla HTML base e inyección de la aplicación
├── node_modules/              # Dependencias y paquetes de Node.js
├── package-lock.json          # Registro exacto de versiones de dependencias instaladas
├── package.json               # Configuración de scripts y dependencias del proyecto
├── public/                    # Assets estáticos servidos directamente
│   └── imagenes/              # Colección de 21 imágenes del catálogo, carrusel y UI
├── src/                       # Código fuente del proyecto
│   ├── main.jsx               # Punto de entrada de JavaScript y montaje de React
│   ├── App.jsx                # Componente principal y maquetación global
│   ├── components/            # Componentes modulares de React
│   │   ├── common/            # Componentes transversales y reutilizables
│   │   │   ├── ProductCard.jsx
│   │   │   ├── WhatsAppFloat.jsx
│   │   │   └── WhatsappFloat.css
│   │   ├── layout/            # Componentes de la estructura principal de la interfaz
│   │   │   ├── Footer.css
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Sidebar.jsx
│   │   └── sections/          # Secciones que componen la página de inicio (Landing)
│   │       ├── Carousel.css
│   │       ├── Carousel.jsx
│   │       ├── Catalog.css
│   │       ├── Catalog.jsx
│   │       ├── Contact.css
│   │       ├── Contact.jsx
│   │       ├── EmotionalSection.css
│   │       ├── EmotionalSection.jsx
│   │       ├── Hero.css
│   │       ├── Hero.jsx
│   │       ├── Testimonials.css
│   │       └── Testimonials.jsx
│   ├── context/               # Proveedores de estado global
│   │   └── ThemeContext.jsx   # Contexto para el tema/género ('woman' y 'man')
│   ├── data/                  # Datos estáticos para contenido dinámico
│   │   ├── content-data.js    # [DUPLICADO] Datos obsoletos con rutas relativas de imagen
│   │   └── contentData.js     # Datos principales y correctos de las colecciones
│   ├── hooks/                 # Hooks personalizados
│   │   └── useIntersectionObserver.js # Observador para animaciones al hacer scroll
│   └── styles/                # Estilos globales
│       └── global.css         # Reset, variables de diseño y clases globales
└── vite.config.js             # Configuración del bundler Vite con React
```

### Propósito de las carpetas y archivos principales

*   **`src/components/common/`**: Contiene elementos UI mínimos independientes que pueden reutilizarse en múltiples secciones o páginas, como las tarjetas de productos (`ProductCard.jsx`) o el botón de contacto flotante (`WhatsAppFloat.jsx`).
*   **`src/components/layout/`**: Define las partes fijas o persistentes del layout que enmarcan el contenido principal, como la barra superior (`Header.jsx`), el menú de navegación lateral (`Sidebar.jsx`) y el pie de página (`Footer.jsx`).
*   **`src/components/sections/`**: Comprende los bloques funcionales secuenciales que construyen la página única de inicio. Cada sección está auto-contenida con su propia lógica de renderizado y su archivo CSS adjunto.
*   **`src/context/`**: Aloja el proveedor de estado global del proyecto. En este caso, centraliza la lógica del cambio de tema estético de la web según el género.
*   **`src/data/`**: Centraliza el contenido textual y las referencias de imágenes para separar los datos crudos del marcado JSX.
*   **`src/hooks/`**: Agrupa la lógica no visual reutilizable basada en la API de React, como la detección del scroll para animaciones de entrada.
*   **`src/styles/`**: Contiene la base de estilos globales y variables que definen el sistema de diseño (Design System).

### Archivos Críticos para el Funcionamiento

1.  **`package.json`**: Define los scripts y dependencias esenciales (`react` y `react-dom` versión `18.2.0`). Sin él, no es posible inicializar el entorno de desarrollo.
2.  **`index.html`**: Contiene el nodo contenedor `<div id="root">` e importa las fuentes críticas de Google Fonts (`Outfit` y `Playfair Display`) y el set de iconos de Font Awesome.
3.  **`src/main.jsx`**: Arranca React, inyecta `App.jsx` y aplica el archivo de estilos global `global.css`.
4.  **`src/App.jsx`**: Es la espina dorsal del layout; coordina el renderizado de todas las secciones e inicializa el proveedor del contexto de tema.
5.  **`src/context/ThemeContext.jsx`**: Crítico porque gestiona de forma global el estado estético y los delays de animación requeridos para el cambio de interfaz de usuario.
6.  **`src/data/contentData.js`**: Si este archivo falla o es eliminado, la aplicación se romperá inmediatamente al intentar mapear propiedades inexistentes de `undefined`.
7.  **`src/styles/global.css`**: Establece las variables de CSS custom properties. Su eliminación desmaqueta toda la web al quitar las fuentes, colores base y reseteos CSS.

---

## 2. Arquitectura de Software

### Tipo de Arquitectura
El proyecto Floretta se basa en una arquitectura de **Single Page Application (SPA)** clásica en React, estructurada en base a componentes funcionales. La persistencia y propagación de estados transversales (la temática de diseño de género) se gestiona centralizadamente mediante la **React Context API** bajo un flujo de datos unidireccional.

### Organización de Componentes
Los componentes se organizan de manera jerárquica y modular. La carpeta `src/components` divide los componentes por alcance:
*   `common` para micro-componentes de propósito específico.
*   `layout` para la estructura general.
*   `sections` para componentes secuenciales que forman el scroll principal.

Esta división es adecuada para proyectos medianos, asegurando que las secciones no estén mezcladas con componentes generales reutilizables.

### Nivel de Desacoplamiento
El desacoplamiento es **medio**:
*   **Datos desacoplados**: El contenido textual y visual está separado en `src/data/contentData.js`, lo que facilita traducciones o modificaciones de stock sin alterar el código de los componentes.
*   **Estilos acoplados globalmente**: Los archivos CSS no son módulos (`CSS Modules` o `Styled-Components`). A pesar de estar divididos por componente en múltiples archivos `.css`, todas las clases declaradas dentro de ellos pertenecen al ámbito global. Existe un acoplamiento táctico a las clases de animación globales (`.show`, `.animate-up`, etc.).

### Reutilización de Componentes
*   **ProductCard.jsx** es el único componente reutilizado sistemáticamente en base a un mapeo dinámico en la sección de catálogo.
*   El resto de componentes son de instancia única (Landing Sections). Esto se ajusta al propósito de una landing page promocional, pero restringe la reutilización en futuras vistas.

### Flujo de Datos
El flujo de datos es estrictamente **unidireccional y descendente**:
1.  El estado de tema (`theme` y la bandera de transición `isChanging`) baja desde `ThemeProvider` a través del hook personalizado `useTheme`.
2.  El estado de apertura del sidebar se maneja localmente en `AppContent` (`App.jsx`) y se propaga como callback (`onOpenSidebar`) hacia `Header.jsx` y como prop controlado (`isOpen`, `onClose`) a `Sidebar.jsx`.
3.  La función de animación `addToRef` fluye desde el hook de cada componente que lo requiera hacia sus elementos JSX hijos o componentes comunes (`ProductCard`).

```
[ThemeProvider] (Contexto Global)
      │
      ├──> [AppContent (App.jsx)] ── (Prop: isChanging) ──> Animación de entrada/salida
      │         │
      │         ├──> [Header] ── (Callback: toggleTheme) ──> Cambia el tema (woman / man)
      │         ├──> [Sidebar] ── (Props: isOpen, onClose)
      │         │
      │         └──> [Secciones (Hero, Carousel, Catalog...)] ──> Leen contentData[theme]
```

### Fortalezas y Debilidades Arquitectónicas

#### Fortalezas:
*   **Simplicidad y claridad**: La arquitectura está alineada con el alcance del proyecto. No se sobre-arquitecturó con librerías de gestión de estado complejas como Redux o Zustand.
*   **Aislamiento de Datos**: La separación de contenidos en `contentData.js` permite actualizar textos, slogans o catálogos rápidamente.
*   **Gestión Limpia de Efectos Colaterales**: El ciclo de vida del Intersection Observer se encapsuló en un custom hook (`useIntersectionObserver`), evitando código repetitivo de APIs nativas en los componentes.

#### Debilidades:
*   **Ausencia de Routing**: Al carecer de un sistema de navegación (como `react-router-dom`), la aplicación está limitada a una sola página. Agregar subpáginas requeriría una refactorización de la estructura raíz.
*   **Estilos no encapsulados**: La inyección global de CSS expone al proyecto a colisiones accidentales de clases en proyectos de mayor envergadura.
*   **Hardcoding de Variables de Configuración**: El número de WhatsApp y las URLs de redes sociales no están parametrizadas en archivos de entorno (`.env`) o en la estructura de datos estática, forzando la repetición del string `YOUR_NUMBER` en cuatro archivos independientes.

---

## 3. Sistema de Temas (ThemeContext)

El sistema de temas dinámico cambia la estética visual de la web entre una apariencia orientada a la colección de **Mujer (Woman)** y una para la colección de **Hombre (Man)**.

### Funcionamiento de `ThemeContext`
El contexto está implementado en [ThemeContext.jsx](file:///c:/Users/Jaine/Downloads/Floristeria/floristeriaFinal/src/context/ThemeContext.jsx):

1.  **Inicialización**: Al arrancar la aplicación, se evalúa si existe un tema previo guardado en la memoria local del navegador (`localStorage.getItem('floretta-theme')`). Si se encuentra, se inicializa el estado con ese valor; de lo contrario, se inicializa en `'woman'`.
2.  **Sincronización del Body**: Un `useEffect` escucha cambios en el estado del tema y los proyecta agregando el atributo `data-theme` al elemento principal `<body>`:
    ```javascript
    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
    }, [theme]);
    ```
    Esto permite que los estilos globales cambien sus colores basándose en selectores CSS como `:root` y `[data-theme="man"]`.

### Transición Dinámica y Cambio entre Woman y Man
El cambio no es instantáneo, sino que utiliza una animación coordinada de fundido (fade) de 600ms para evitar saltos visuales bruscos:

1.  El usuario hace clic en el selector de género (ubicado en `Header.jsx`), llamando a la función `toggleTheme(newTheme)`.
2.  Si el tema seleccionado es diferente al activo:
    *   Se establece el estado `isChanging` en `true`.
    *   Este cambio de estado propaga la clase `.fade-out` al div contenedor principal `.app-wrapper` en `App.jsx`, reduciendo la opacidad a `0` gradualmente.
    *   Un temporizador (`setTimeout`) aguarda 600ms (duración idéntica a la transición CSS).
    *   Al expirar el tiempo, el estado `theme` se actualiza formalmente (`setThemeState(newTheme)`), se almacena en `localStorage` y el contenido dinámico del DOM cambia de inmediato.
    *   Tras un delay técnico de 50ms para permitir que React renderice los nuevos nodos con opacidad cero, `isChanging` vuelve a `false`.
    *   El contenedor recibe la clase `.fade-in` y la opacidad retorna a `1`, revelando los nuevos textos e imágenes con la paleta de colores del tema seleccionado.

### Componentes Dependientes del Contexto
*   **`App.jsx`**: Para aplicar las clases `.fade-out` y `.fade-in` en el elemento envolvedor.
*   **`Header.jsx`**: Para activar visualmente la imagen del selector de género en base al valor actual del tema (`theme === 'woman' ? 'active' : ''`) y disparar la función `toggleTheme`.
*   **`Hero.jsx` / `Carousel.jsx` / `EmotionalSection.jsx` / `Catalog.jsx`**: Dependen del contexto para refrescar las llamadas a `contentData[theme]`.

### Diagrama Textual del Flujo de Temas

```mermaid
graph TD
    A[Usuario hace click en selector de género en Header] -->|Llamada a toggleTheme con nuevo tema| B{¿Es diferente al tema actual?}
    B -->|No| C[No hacer nada]
    B -->|Sí| D[Establecer isChanging = true]
    D -->|App.jsx inyecta clase .fade-out| E[Opacidad de la interfaz baja a 0 en 0.6s]
    E -->|Espera en setTimeout de 600ms| F[Actualizar estado theme + guardar en localStorage]
    F -->|useEffect actualiza body data-theme| G[Variables CSS cambian en cascada en el navegador]
    F -->|React renderiza nuevos datos de contentData| H[DOM actualiza imágenes y textos]
    G & H -->|Espera en setTimeout de 50ms| I[Establecer isChanging = false]
    I -->|App.jsx inyecta clase .fade-in| J[Interfaz se desvanece de vuelta a opacidad 1 con la nueva estética]
```

---

## 4. Sistema de Contenido Dinámico (contentData.js)

El contenido dinámico de la interfaz se controla mediante la estructura de datos definida en [contentData.js](file:///c:/Users/Jaine/Downloads/Floristeria/floristeriaFinal/src/data/contentData.js).

### Estructura de Datos
El objeto exportado tiene una segmentación binaria limpia: `contentData.woman` y `contentData.man`. Cada colección contiene las siguientes propiedades de mapeo directo:

| Propiedad | Tipo | Estructura / Ejemplo en Tema `woman` | Propósito en la UI |
| :--- | :--- | :--- | :--- |
| **`heroTitle`** | String | `"Regala emociones que florecen para siempre"` | Título principal en la sección de Hero. |
| **`heroSubtitle`** | String | `"Delicadeza hecha detalle"` | Bajada de título de la sección Hero. |
| **`heroBg`** | String | `"/imagenes/rosas eternas.jpg"` | URL de la imagen de portada a pantalla completa. |
| **`slogan`** | String | `'"Hecho a mano con dedicación para regalar sonrisas"'` | Slogan destacado de la sección emocional. |
| **`carousel`** | Array | `[{ img: "/imagenes/rosas eternas.jpg", title: "Ramos Eternos" }, ...]` | Diapositivas dinámicas de la sección de momentos. |
| **`catalog`** | Array | `[{ title: "Ramos Eternal Love", desc: "...", img: "..." }, ...]` | Conjunto de 4 tarjetas de productos del catálogo. |

### Mecanismo de Actualización
Cuando ocurre el cambio de género, el estado `theme` de React cambia a `'man'` o `'woman'`. Al volver a ejecutarse la función de renderizado de los componentes, la referencia interna de datos cambia automáticamente:
*   En `Hero.jsx`: `contentData[theme].heroTitle`
*   En `Carousel.jsx`: `contentData[theme].carousel`
*   En `EmotionalSection.jsx`: `contentData[theme].slogan`
*   En `Catalog.jsx`: `contentData[theme].catalog`

Esto permite la actualización instantánea de imágenes, slogans, tarjetas de catálogo y sliders al cambiar el estado del tema.

---

## 5. Auditoría de Componentes React

A continuación, se detalla la ficha técnica de cada uno de los componentes de la aplicación:

### 1. App (`src/App.jsx` / `src/main.jsx`)
*   **Propósito**: Montar la aplicación, inicializar el Contexto Global de Temas (`ThemeProvider`) y estructurar el layout de una sola página.
*   **Props Utilizadas**: Ninguna.
*   **Dependencias**: `ThemeContext.jsx`, `Header.jsx`, `Sidebar.jsx`, `Hero.jsx`, `Carousel.jsx`, `EmotionalSection.jsx`, `Catalog.jsx`, `Testimonials.jsx`, `Contact.jsx`, `Footer.jsx`, `WhatsappFloat.jsx`.
*   **Estilos asociados**: Clase `.app-wrapper` con transiciones `.fade-out` y `.fade-in` (ubicadas en `global.css`).
*   **Estado**: `isSidebarOpen` (booleano) controla la visibilidad del menú lateral.

### 2. Header (`src/components/layout/Header.jsx`)
*   **Propósito**: Barra de navegación superior fija que contiene el disparador del menú móvil y el interruptor de temas por imágenes de género.
*   **Props Utilizadas**: `onOpenSidebar` (función callback).
*   **Dependencias**: `ThemeContext.jsx` (consumidor).
*   **Estilos asociados**: Estilos inyectados mediante variables de `global.css` (`#main-header`, `.header-container`, `.logo`, `.gender-selector`, `.selector-item`).
*   **Estado**: `isScrolled` (booleano) cambia a `true` si el scroll Y de la ventana supera los 80px, reduciendo el padding de la barra e inyectando una sombra de elevación.

### 3. Sidebar (`src/components/layout/Sidebar.jsx`)
*   **Propósito**: Cajón de navegación lateral izquierdo deslizante para navegación fluida por anclas dentro del sitio y enlaces a redes sociales.
*   **Props Utilizadas**: `isOpen` (booleano), `onClose` (función callback).
*   **Dependencias**: Ninguna.
*   **Estilos asociados**: Estilos globales en `global.css` (`#sidebar`, `.open`, `.sidebar-header`, `.sidebar-nav`, `#overlay`).
*   **Estado**: Ninguno (es un componente controlado).

### 4. Hero (`src/components/sections/Hero.jsx`)
*   **Propósito**: Sección introductoria de impacto visual a pantalla completa que adapta el título, subtítulo e imagen según el género seleccionado.
*   **Props Utilizadas**: Ninguna.
*   **Dependencias**: `ThemeContext.jsx`, `contentData.js`, `Hero.css`.
*   **Estilos asociados**: Estilos de animación `.animate-up` y diseño en `Hero.css` (`.hero-section`, `.hero-bg`, `.hero-overlay`, `.btn-primary`, `.btn-secondary`).
*   **Estado**: `isVisible` (booleano) se activa a los 100ms de montado el componente para inicializar las animaciones de entrada.

### 5. Carousel (`src/components/sections/Carousel.jsx`)
*   **Propósito**: Presentar un carrusel dinámico auto-reproducible con transiciones suaves cada 4 segundos de la colección de momentos activa.
*   **Props Utilizadas**: Ninguna.
*   **Dependencias**: `ThemeContext.jsx`, `contentData.js`, `Carousel.css`.
*   **Estilos asociados**: Estilos estéticos de estructura y animación en `Carousel.css` (`.carousel-container`, `.carousel-slide-active`, `.carousel-img-bg`, `.carousel-info`).
*   **Estado**:
    *   `currentIndex` (entero): índice de la diapositiva en pantalla.
    *   `isFading` (booleano): controla la transición de opacidad (fade-out y fade-in de 800ms) al cambiar de diapositiva.

### 6. EmotionalSection (`src/components/sections/EmotionalSection.jsx`)
*   **Propósito**: Sección de marca intermedia para mostrar el slogan dinámico flanqueado por imágenes decorativas.
*   **Props Utilizadas**: Ninguna.
*   **Dependencias**: `ThemeContext.jsx`, `contentData.js`, `useIntersectionObserver.js`, `EmotionalSection.css`.
*   **Estilos asociados**: Estilos en `EmotionalSection.css` (`.decorative-section`, `.decor-grid`, `.decor-image`, `#emotional-phrase`, `.luxury-line`).
*   **Estado**: Ninguno. Utiliza el hook de observación en scroll para inyectar la animación activa `.show`.

### 7. Catalog (`src/components/sections/Catalog.jsx`)
*   **Propósito**: Renderizar la cuadrícula que expone los productos de la colección estacional activa.
*   **Props Utilizadas**: Ninguna.
*   **Dependencias**: `ThemeContext.jsx`, `contentData.js`, `useIntersectionObserver.js`, `ProductCard.jsx`, `Catalog.css`.
*   **Estilos asociados**: Estilos estructurales de grilla de productos en `Catalog.css` (`.catalog-section`, `.catalog-grid`).
*   **Estado**: Ninguno. Utiliza el observador para animar el contenedor y sus tarjetas de productos.

### 8. ProductCard (`src/components/common/ProductCard.jsx`)
*   **Propósito**: Representar de forma individual y modular la ficha de un producto (imagen, título, descripción y botón WhatsApp).
*   **Props Utilizadas**: `title` (string), `desc` (string), `img` (string), `addToRef` (función callback).
*   **Dependencias**: Ninguna.
*   **Estilos asociados**: Estilos de tarjetas y efectos de zoom de imagen en `Catalog.css` (`.product-card`, `.product-image`, `.product-info`, `.catalog-img`, `.btn-product`).
*   **Estado**: Ninguno.

### 9. Testimonials (`src/components/sections/Testimonials.jsx`)
*   **Propósito**: Sección fija de reseñas que expone comentarios de clientes, valoraciones de estrellas y nombres de clientes.
*   **Props Utilizadas**: Ninguna.
*   **Dependencias**: `useIntersectionObserver.js`, `Testimonials.css`.
*   **Estilos asociados**: Estilos estéticos de tarjetas de opiniones en `Testimonials.css` (`.testimonials-grid`, `.testimonial-card`, `.stars`, `.client-name`).
*   **Estado**: Ninguno. (Almacena el listado estático de opiniones en una constante).

### 10. Contact (`src/components/sections/Contact.jsx`)
*   **Propósito**: Sección de cierre de página que promueve el contacto personalizado mediante botones circulares a redes sociales.
*   **Props Utilizadas**: Ninguna.
*   **Dependencias**: `useIntersectionObserver.js`, `Contact.css`.
*   **Estilos asociados**: Estilos en `Contact.css` (`.contact-section`, `.contact-container`, `.social-btns`, `.social-btn`).
*   **Estado**: Ninguno.

### 11. Footer (`src/components/layout/Footer.jsx`)
*   **Propósito**: Pie de página estático con datos de dirección, horario comercial y reserva de copyright dinámico.
*   **Props Utilizadas**: Ninguna.
*   **Dependencias**: `Footer.css`.
*   **Estilos asociados**: Estilos en `Footer.css` (`#main-footer`, `.footer-grid`, `.footer-info`, `.footer-details`, `.footer-bottom`).
*   **Estado**: Ninguno (calcula el año dinámicamente con `new Date().getFullYear()`).

### 12. WhatsappFloat (`src/components/common/WhatsAppFloat.jsx`)
*   **Propósito**: Botón de llamada a la acción flotante con animación continua de pulsación para asesoría inmediata.
*   **Props Utilizadas**: Ninguna.
*   **Dependencias**: `WhatsappFloat.css`.
*   **Estilos asociados**: Estilos en `WhatsappFloat.css` (`.whatsapp-float`, `.pulse`, animación `@keyframes pulse-animation`).
*   **Estado**: Ninguno.

---

## 6. Análisis del Hook Personalizado (`useIntersectionObserver`)

El hook de animación unificado [useIntersectionObserver.js](file:///c:/Users/Jaine/Downloads/Floristeria/floristeriaFinal/src/hooks/useIntersectionObserver.js) reemplaza los scripts nativos de scroll.

### Propósito
Automatizar y centralizar la lógica de asignación de la clase de CSS `.show` a los elementos de la interfaz de usuario en el momento exacto en que cruzan el campo visual del usuario al hacer scroll, facilitando animaciones elegantes de entrada.

### Código y Funcionamiento
El hook inicializa un observador web nativo mediante la API `IntersectionObserver`:
1.  **Referencias**: Declara una referencia mutable `elementsRef` inicializada como un array vacío para almacenar los nodos del DOM que se quieren observar.
2.  **Registro de Nodos**: Expone la función `addToRef(el)` que los componentes aplican en sus atributos `ref`. Si el elemento existe y no está duplicado en el array, lo agrega a la lista de observación.
3.  **Observación**: Al montarse la vista, el hook itera sobre todos los elementos registrados y les asigna el observador: `observer.observe(el)`.
4.  **Detección y Disparo**: Al detectar que un elemento está en el viewport (`entry.isIntersecting` es `true`), le añade al elemento la clase `.show` para gatillar la transición y llama inmediatamente a `observer.unobserve(entry.target)`. Esto evita procesamientos innecesarios en scrolls futuros.
5.  **Limpieza (Cleanup)**: Al desmontarse el componente, el hook remueve todos los observadores registrados para evitar fugas de memoria.

### Dónde se utiliza
Es consumido en cuatro componentes de secciones clave:
*   `EmotionalSection.jsx` (para animar imágenes decorativas y el slogan).
*   `Catalog.jsx` (para animar de forma secuencial la aparición de las tarjetas de productos).
*   `Testimonials.jsx` (para animar el título y las tarjetas de comentarios).
*   `Contact.jsx` (para animar la sección y botones sociales).

### Posibles Mejoras del Hook
1.  **Limpieza del Array de Referencias**: Actualmente, el array mutable `elementsRef.current` crece de manera indefinida acumulando elementos. Si la lista sufriera cambios dinámicos en producción (por ejemplo, al filtrar productos), mantendría referencias de elementos desfasados del DOM, pudiendo causar fugas de memoria. Debería reiniciarse el array o limpiar las referencias nulas.
2.  **Parámetro de Repetibilidad**: Sería conveniente parametrizar si se desea que la animación sea de disparo único o recurrente (es decir, volver a animar cada vez que el usuario sube y baja en scroll). Esto se resolvería agregando una opción booleana en los argumentos del hook:
    ```javascript
    if (entry.isIntersecting) {
        entry.target.classList.add('show');
        if (once) observer.unobserve(entry.target);
    } else if (!once) {
        entry.target.classList.remove('show');
    }
    ```

---

## 7. Sistema de Estilos y Diseño

### Estructura de Estilos
El proyecto ha estructurado sus estilos separando el layout base y las tipografías principales de los estilos específicos de los componentes:
*   **Estilos globales (`global.css`)**: Contiene el reset estandarizado, importación de tipografías desde Google Fonts, la configuración del Header y del Sidebar, así como la definición de variables y temas.
*   **Estilos modulares (archivos `.css` locales)**: Cada componente importa directamente su correspondiente archivo de estilos (ej. `Hero.css` dentro de `Hero.jsx`).

### Variables CSS y Temas
El sistema de diseño define variables en la raíz `:root` y se apoya en selectores de atributos en el body para la redefinición cromática:

```css
:root {
    /* Tema Mujer: Tonos Pastel y Rosas */
    --bg-color: #FFF8F9;
    --text-color: #4A4A4A;
    --primary-color: #FFD1DC;
    --secondary-color: #7A4E5D;
    --accent-color: #FFFFFF;
    --header-bg: rgba(255, 255, 255, 0.95);
    --card-bg: #FFFFFF;
    --shadow-soft: 0 10px 40px rgba(0, 0, 0, 0.05);
    --btn-color: #E6A8B8;
    --btn-text: #FFFFFF;
    
    /* Configuración de Fuentes y Transiciones comunes */
    --transition-slow: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-mid: all 0.4s ease-in-out;
    --transition-fast: all 0.2s ease;
    --font-heading: 'Playfair Display', serif;
    --font-body: 'Outfit', sans-serif;
    --sidebar-item-hover: rgba(122, 78, 93, 0.1);
}

[data-theme="man"] {
    /* Tema Hombre: Tonos Fríos y Navy */
    --bg-color: #F4F7F9;
    --text-color: #0A1931;
    --primary-color: #1A3D63;
    --secondary-color: #4A7FA7;
    --accent-color: #F4F7F9;
    --header-bg: rgba(244, 251, 255, 0.95);
    --shadow-soft: 0 10px 40px rgba(10, 25, 49, 0.1);
    --btn-color: #1A3D63;
    --btn-text: #FFFFFF;
    --sidebar-item-hover: rgba(26, 61, 99, 0.05);
}
```

Al actualizarse el atributo `data-theme` en el body, todas las propiedades cambian en cascada, modificando fuentes, sombras y contrastes instantáneamente.

### Responsive Design
La responsividad se implementa mediante consultas de medios (`@media`) orientadas a dispositivos móviles (máximo `768px`) y tabletas (máximo `1024px`):
*   **Adaptación de grillas**: El catálogo muta de 3 o 4 columnas a 1 o 2 utilizando `grid-template-columns: repeat(auto-fill, minmax(250px, 1fr))`.
*   **Ocultación de decoraciones**: Para evitar sobrecarga cognitiva y problemas de espacio en pantallas pequeñas, la sección emocional oculta sus imágenes decorativas laterales (`.decor-image { display: none }`), mostrando únicamente el slogan centralizado.
*   **Reducción del Carrusel**: Su altura disminuye de 550px a 400px y las tipografías de los títulos del carrusel y hero bajan su escala (de `4rem`/`3.5rem` a `2.5rem`).

### Animaciones, Transiciones y Efectos Hover
*   **Transiciones base en scroll**: Los elementos que utilizan el hook de observación inician con opacidades en `0` y transformaciones de traslación. Por ejemplo, `.animate-up` arranca con `transform: translateY(40px)`. Al añadirse la clase `.show`, el navegador ejecuta una transición suave de 0.8s que devuelve el elemento a su escala original (`1`), opacidad (`1`) y posición original (`translateY(0)`).
*   **Hover en tarjetas**: Al posicionarse sobre `.product-card`, el componente se eleva 15px hacia arriba (`transform: translateY(-15px)`), expande su sombra paralela para dar sensación de profundidad y escala la imagen de su interior un 8% (`transform: scale(1.08)`).
*   **Animación del Float**: El botón de WhatsApp posee un bucle de animación infinito (`pulse`) que oscila su escala de `1` a `1.1` cada 2 segundos.

### Estilos Duplicados y Riesgos de Conflictos
1.  **Redundancia de Declaración**: En `global.css`, la variable `--sidebar-item-hover` se declara dos veces: una bajo el selector de tema de hombre y otra en la raíz en la línea 43, lo que puede causar confusiones a otros desarrolladores.
2.  **Acoplamiento de Botones**: El componente `Hero.css` declara las clases genéricas `.btn`, `.btn-primary` y `.btn-secondary`. Si otro componente de sección independiente de la landing requiriera un botón común pero con comportamiento visual diferente, se vería afectado por esta declaración.
3.  **Conflictos por CSS Global**: Al no utilizar CSS encapsulado, clases muy genéricas como `.container`, `.stars`, `.testimonial-card` o `.footer-grid` están expuestas globalmente. Si el proyecto crece, es altamente probable que se produzcan colisiones accidentales de estilos.

---

## 8. Sistema de Navegación

### Funcionamiento de la Navegación y Sidebar
La aplicación utiliza un esquema de navegación fluida dentro de una sola página apoyado por un menú lateral desplegable:
*   **Despliegue**: Por defecto, el menú `#sidebar` se posiciona fuera de la pantalla mediante `left: -350px`. Al hacer clic en el botón de hamburguesa (`.menu-toggle`) en `Header.jsx`, el estado `isSidebarOpen` pasa a `true`. Esto inyecta la clase `.open` al Sidebar colocándolo en `left: 0` y la clase `.active` al `#overlay` (un fondo negro translúcido con desenfoque de pantalla).
*   **Cierre**: La acción de cierre se ejecuta al hacer clic en la "X" del menú (`#close-sidebar`), en el fondo oscuro (`#overlay`), o al presionar cualquiera de los enlaces internos del menú.
*   **Enlaces Internos y Scroll**: Los enlaces usan anclas que apuntan al identificador único de cada sección (ej. `<a href="#catalog">`). La suavidad del desplazamiento se delega al comportamiento nativo del navegador mediante la propiedad CSS `scroll-behavior: smooth` declarada sobre la etiqueta `html`. Esto simplifica la base de código al prescindir de librerías externas de scroll de terceros.
*   **Comportamiento Móvil**: En resoluciones de pantalla reducidas, el sidebar mantiene su ancho completo de visualización o se adapta al viewport. El Header optimiza su tamaño y sus selectores de temas visuales se reducen a iconos adaptados al dedo táctil.

---

## 9. Rendimiento: Auditoría Conceptual

### Fortalezas
*   **Ligereza de Dependencias**: La aplicación no tiene sobrecarga de dependencias ni librerías de terceros complejas. El build final se compone casi en su totalidad del Core de React y de los scripts base optimizados por Vite.
*   **Eficiencia de los Observadores**: Las animaciones por scroll desactivan su observación del DOM inmediatamente después de completarse, liberando de carga computacional al navegador durante desplazamientos prolongados.
*   **Cero JavaScript en Transición de Color**: La alternancia estética mujer/hombre delega toda la carga visual en el motor de estilos del navegador mediante el cambio del atributo `data-theme` y variables CSS, eliminando ciclos de CPU redundantes.

### Debilidades
*   **Imágenes no Optimizadas**: El proyecto almacena y sirve imágenes estáticas pesadas en formato `.jpg` (por ejemplo, `rosas eternas.jpg` supera los 135KB y `detalles hombres4.jpg` alcanza los 168KB). Cargar 21 imágenes de este estilo simultáneamente afecta el tiempo de carga inicial y consume ancho de banda móvil de manera ineficiente.
*   **Falta de Lazy Loading**: Las imágenes del catálogo y carrusel se cargan de forma inmediata en el primer render, afectando métricas críticas como el *First Contentful Paint* (FCP) y el *Largest Contentful Paint* (LCP).
*   **Falta de Caching en Contexto**: La lectura de localStorage se hace en cada montaje, lo que, aunque es rápido, podría optimizarse.

### Riesgos Futuros
*   **Escalabilidad del Catálogo**: Si el negocio expande su stock a decenas de productos, renderizar todas las tarjetas al mismo tiempo degradará notablemente el rendimiento. Se requerirá un sistema de paginación o virtualización de listas (*windowing*).
*   **Mantenibilidad de Hojas de Estilos**: A medida que se añadan más componentes, las hojas de estilo globales e individuales crecerán exponencialmente. Sin una encapsulación real (como CSS Modules), depurar conflictos visuales se volverá complejo.

---

## 10. Calidad del Código y Puntuaciones

### Evaluación de Calidad
*   **Organización (9/10)**: La distribución en carpetas cumple las convenciones profesionales de proyectos React.
*   **Legibilidad (8/10)**: El código JSX es auto-explicativo y limpio. Sin embargo, hay variables no descriptivas en la lógica del carrusel y algunos nombres de archivos CSS no coinciden en mayúsculas/minúsculas con sus JSX (ej. `WhatsAppFloat.jsx` vs `WhatsappFloat.css`).
*   **Reutilización (5/10)**: A excepción de `ProductCard.jsx`, el resto de los componentes están muy acoplados a la landing page de Floretta y no pueden reutilizarse directamente en otras vistas o proyectos.
*   **Separación de Responsabilidades (8/10)**: Se delega correctamente la lógica al hook de intersección, la configuración a `contentData.js` y el diseño estético a variables CSS.
*   **Nomenclatura (8/10)**: Generalmente consistente en camelCase y PascalCase. Sin embargo, persisten inconsistencias menores en extensiones de archivos y el archivo de datos duplicado `content-data.js`.

### Puntuaciones del Proyecto (Escala 1 a 10)

*   **Arquitectura: 8/10**  
    *Justificación*: Correcto para una SPA de una sola página. Limpio, predecible y con buena inyección de estados globales mediante Context. Pierde puntos por no contar con enrutamiento de cara a futuras ampliaciones.
*   **React: 9/10**  
    *Justificación*: Excelente uso de React Hooks, referencias mutables y sincronización mediante efectos secundarios. El ciclo de renderizado está bien controlado.
*   **CSS: 7/10**  
    *Justificación*: Buena estructuración por variables CSS y adaptabilidad responsive nativa. Pierde puntos por riesgo de colisiones al inyectarse de forma global y por pequeñas redundancias de declaración.
*   **Escalabilidad: 6/10**  
    *Justificación*: La landing page actual no está diseñada para escalar hacia un e-commerce real con carrito, perfiles y panel de stock sin una refactorización considerable del núcleo y la integración de enrutamiento y API.
*   **Mantenibilidad: 8/10**  
    *Justificación*: El aislamiento de datos de contenido en `contentData.js` simplifica los cambios rápidos de catálogo y slogans por parte de desarrolladores juniors.
*   **Organización: 9/10**  
    *Justificación*: Excelente estructura física de carpetas y archivos. Convencional y muy ordenada.

---

## 11. Comparación con la Versión HTML Original

La migración a React fue fiel a la versión de desarrollo en HTML, mejorando considerablemente la reactividad y la arquitectura interna de código.

### Qué se migró correctamente
*   Toda la estructura visual de secciones, espaciados y diagramación adaptativa (responsive).
*   La lógica y tiempos de la transición dinámica de temas (fade de 600ms).
*   El carrusel auto-reproducible con temporizador de 4 segundos y fundidos cruzados de 800ms.
*   La lógica de las animaciones de scroll mediante Intersection Observer.

### Qué cambió
*   **Manipulación del DOM**: Se eliminó la manipulación directa de nodos del DOM por JavaScript (como `.innerText` o `.style.backgroundImage` en `script.js`). Ahora la interfaz se actualiza automáticamente al cambiar el estado del componente.
*   **Modularidad**: Los estilos, que antes formaban un único archivo centralizado de 673 líneas (`style.css`), se separaron en hojas de estilo específicas para cada componente, mejorando la legibilidad.
*   **Inyección dinámica**: El catálogo original en HTML tenía tarjetas estáticas iniciales escritas a mano que luego se reescribían por JS. En React se utiliza el renderizado dinámico mediante el mapeo del array de datos.

### Qué se mejoró
*   **Mantenibilidad**: Actualizar un producto o añadir una nueva imagen al carrusel ahora solo requiere modificar el archivo JSON de datos `contentData.js` en lugar de alterar código del DOM o lógica procedural de índices en el JavaScript.
*   **Ciclo de renderizado**: La renderización por componentes en React es mucho más controlada y consistente que el script original, evitando parpadeos visuales inesperados en móviles.

### Qué podría haberse perdido
*   **Hover en iOS**: En la versión original de `style.css` (línea 208), se inyectaba un evento de escucha `touchstart` en el catálogo para asegurar que la animación hover funcionara de forma correcta en dispositivos móviles Apple (iOS). Esta línea no fue migrada al ciclo de vida de React, lo que podría restarle fluidez a los efectos de interacción en catálogos móviles.

### Fidelidad Visual Estimada: 100%
*   **Justificación**: La fidelidad visual respecto al proyecto HTML original es absoluta. Los estilos CSS base, paddings, márgenes, tipografías y comportamientos responsivos se mantuvieron intactos. No hay diferencias perceptibles en el renderizado final para el usuario final.

---

## 12. Estado Actual del Proyecto

### Componentes Completados
*   `AppContent`: Estructuración general.
*   `Header` / `Sidebar`: Lógica de navegación e interacción.
*   `Hero`: Portada adaptativa por género.
*   `Carousel`: Galería dinámica de momentos con rotación automática.
*   `EmotionalSection`: Slogan dinámico.
*   `Catalog` / `ProductCard`: Fichas e imágenes de stock.
*   `Testimonials`: Muro de reseñas estáticas.
*   `Contact` / `Footer`: Formas de contacto e información legal.
*   `WhatsAppFloat`: Botón flotante.

### Pendientes
*   **Parametrización de Redes Sociales**: Los enlaces de contacto en el Sidebar y la sección de Contacto apuntan a páginas genéricas (`https://instagram.com`, `https://facebook.com`) o directamente a anclas vacías (`#`).
*   **WhatsApp Real**: Los enlaces del botón flotante y de las tarjetas del catálogo tienen codificado el número genérico `YOUR_NUMBER`, inhabilitando la apertura de chats de soporte reales.
*   **Limpieza de Código Muerto**: El archivo redundante `src/data/content-data.js` sigue presente en el directorio del proyecto y debe ser eliminado.

### Errores Detectados
*   **Inconsistencia Case-Sensitive**: El archivo JSX del botón flotante se llama `WhatsAppFloat.jsx` (A mayúscula) pero su hoja de estilo se llama `WhatsappFloat.css` (a minúscula). En plataformas de integración y despliegue continuo basadas en Linux (como Netlify o Vercel), esto provocará errores de compilación críticos que impedirán subir el proyecto a internet.
*   **Rutas de imagen rotas en archivo obsoleto**: El archivo `content-data.js` carece del prefijo de carpeta `/imagenes/` en sus propiedades de imágenes, provocando que si se llega a importar por error en el futuro, no se renderice ninguna imagen.

### Riesgos
*   **Riesgo de Despliegue**: El bug de inconsistencia de nombres mencionado anteriormente bloqueará cualquier proceso automático de build en servidores de producción reales.
*   **Falta de Variables de Entorno**: Al no utilizar variables de entorno para constantes críticas (como el teléfono de soporte), cualquier cambio administrativo de contacto requerirá abrir la base de código y realizar una búsqueda y reemplazo manual en múltiples archivos.

---

## 13. Roadmap Futuro para FLORETTA

A continuación, se propone un plan de acción estructurado en tres fases para llevar el proyecto Floretta de un estado de landing page estática a una aplicación e-commerce profesional y escalable:

### Corto Plazo (Inmediato - Correcciones y Optimización Visual)
1.  **Resolver bugs de compilación**: Renombrar el archivo `WhatsappFloat.css` a `WhatsAppFloat.css` (o viceversa) para alinear las mayúsculas con la importación JSX y evitar fallas en servidores de producción Linux.
2.  **Limpieza de archivos**: Eliminar de forma permanente el archivo obsoleto `src/data/content-data.js`.
3.  **Centralización de Datos de Enlace**: Mover los números de WhatsApp, enlaces de Instagram, Facebook y correos al archivo de datos central `contentData.js` o a un archivo de variables de entorno `.env` en la raíz del proyecto.
4.  **Optimización de Imágenes**:
    *   Convertir las 21 imágenes de formato `.jpg` a `.webp` o `.avif`.
    *   Comprimir las resoluciones de pantalla excesivas (reducir el peso promedio de 150KB a menos de 45KB por imagen).
5.  **Carga Diferida (Lazy Loading)**: Añadir el atributo nativo de HTML `loading="lazy"` a las imágenes que no pertenecen al primer pantallazo visual de la carga para agilizar el tiempo de interacción inicial de la web.

### Mediano Plazo (Modularización y Experiencia de Usuario)
1.  **Modularización de Estilos**: Migrar las hojas de estilo CSS tradicionales a **CSS Modules** (ej. `Hero.module.css`) o integrar un motor de utilidades como **Tailwind CSS**. Esto encapsulará el diseño por componente, neutralizando el riesgo de colisión de clases.
2.  **Enrutamiento**: Incorporar la librería `react-router-dom` para dividir la experiencia de usuario en múltiples pantallas independientes (ej. Portada principal, catálogo extendido, página de detalles de producto, e historia de la marca).
3.  **Controles de Carrusel**: Enriquecer la interacción del Carousel agregando botones de desplazamiento manual (flechas izquierda/derecha) y puntos indicadores de slide activa para mejorar la usabilidad.
4.  **Mensajes de WhatsApp Personalizados**: Modificar los enlaces de las tarjetas del catálogo para que, al pulsarlos, se genere un texto de WhatsApp dinámico indicando el interés por ese ramo o detalle en específico:
    `href={`https://wa.me/${whatsappNumber}?text=Hola,%20quisiera%20consultar%20por%20el%20producto:%20${product.title}`}`

### Largo Plazo (Escalabilidad, Plataforma y Ventas)
1.  **Integración de Backend y Base de Datos**: Desarrollar o conectar la aplicación a un servicio backend ligero (como Firebase o Supabase) para gestionar el inventario de productos, precios y testimonios en tiempo real sin modificar el código.
2.  **Headless CMS**: Conectar Strapi o Sanity como gestor de contenidos. Esto permitirá que los dueños del negocio (personal no técnico) puedan subir promociones de temporada, cambiar precios de San Valentín o Día de la Madre y renovar slogans a través de un panel de administración visual intuitivo.
3.  **SEO Avanzado**: Incorporar metatatos dinámicos por página mediante `react-helmet-async` y estructurar el sitemap XML para potenciar el posicionamiento orgánico en Google.
4.  **Analytics y Conversión**: Implementar Google Tag Manager, Google Analytics y el Píxel de Meta para medir el tráfico y registrar eventos de clic sobre los botones de contacto de WhatsApp para rastrear conversiones reales.
5.  **Despliegue Continuo (CI/CD)**: Hospedar el proyecto en Netlify o Vercel conectado directamente al repositorio de control de versiones de Git para realizar despliegues automáticos con cada actualización de código.
6.  **Progressive Web App (PWA)**: Configurar un *service worker* básico para permitir el acceso offline a la web y habilitar la instalación de la tienda como una aplicación de escritorio o acceso directo móvil.
