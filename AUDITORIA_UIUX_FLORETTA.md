# AUDITORÍA DE DISEÑO VISUAL Y EXPERIENCIA DE USUARIO (UI/UX): FLORETTA BOUTIQUE

Este documento presenta una auditoría detallada de la interfaz de usuario (UI) y la experiencia de usuario (UX) del proyecto **FLORETTA**. Como especialistas en desarrollo web y diseño de productos digitales, analizamos críticamente la disposición visual, la interactividad de los componentes, la redacción comercial y los embudos de conversión, proponiendo soluciones prácticas enfocadas en un negocio real.

---

## 1. Análisis Visual General

### Apariencia General
La página ofrece una estética sumamente refinada, elegante y minimalista que encaja perfectamente con el concepto de una boutique de lujo o de regalos de alta gama. El contraste cromático entre los dos temas (mujer y hombre) le confiere una identidad única en el sector artesanal y floral.

### Fortalezas Visuales
*   **Identidad Cromática Coherente**: La paleta rosa pastel y tonos tierra para la colección femenina, y azul marino con gris acero para la masculina, crea atmósferas estéticas muy bien diferenciadas y agradables al ojo.
*   **Tipografía de Lujo**: La combinación de *Playfair Display* (títulos con serif clásicos y elegantes) y *Outfit* (cuerpo moderno sans-serif de excelente legibilidad) aporta distinción y sofisticación.
*   **Transiciones Fluidas**: El desvanecimiento cruzado de 600ms al alternar el género del sitio suaviza el cambio visual, evitando parpadeos bruscos de imágenes y textos.
*   **Animaciones en Scroll**: Las entradas progresivas mediante Intersection Observer añaden dinamismo e interactividad de alto nivel sin saturar al usuario.

### Debilidades Visuales
*   **Ausencia de Controles de Navegación en el Carrusel**: El cambio automático es ciego. El usuario no sabe cuántos slides existen ni puede pausar o retroceder, lo que genera frustración (UX deficiente).
*   **Pérdida de Detalles por Recortes Estirados**: El uso de `background-size: cover;` en el carrusel corta partes esenciales de las fotos en resoluciones móviles o intermedias, a veces dejando fuera de encuadre el empaque o la copa del ramo floral.
*   **Contraste Deficiente en Textos sobre Imágenes**: En pantallas móviles, el texto blanco de las diapositivas o del Hero choca con los fondos florales claros de las imágenes, dificultando la lectura.
*   **Falta de Consistencia en Elementos Interactivos**: Algunos botones cambian de color con hover de forma instantánea y otros de forma gradual, rompiendo la uniformidad de las micro-interacciones.

### Imagen de Marca y Modernidad
*   **Imagen Premium**: **Sí, se transmite con éxito.** La limpieza visual, el uso de amplios márgenes (padding de 100px-120px) y la ausencia de banners publicitarios invasivos le dan una apariencia de alta costura.
*   **Floristería Moderna**: **Sí.** Rompe con el esquema tradicional de floristería digital recargada (que suele saturar de ofertas rojas y tipografías cursivas anticuadas), optando por un estilo boutique de autor que valora el detalle artesanal.

---

## 2. Auditoría Específica del Carrusel (Componente `Carousel`)

El carrusel es una pieza central de la landing page, pero posee problemas estructurales de adaptabilidad de imágenes.

### Relación de Aspecto y Resoluciones Recomendadas

Debido a que el contenedor del carrusel mide 550px de altura en escritorio y 400px en tablets/móviles, y su ancho se adapta de forma porcentual (90% del ancho de pantalla), la relación de aspecto varía dramáticamente según el dispositivo.

Para evitar recortes indeseados del producto, se recomiendan las siguientes especificaciones:

| Dispositivo | Relación de Aspecto | Resolución Recomendada (Ancho x Alto) | Comportamiento Visual |
| :--- | :--- | :--- | :--- |
| **Escritorio (Laptops/PC)** | ~2.2:1 (Panorámico) | **1200 x 550 px** (dentro de contenedor)<br>**1920 x 880 px** (pantalla completa) | Imagen horizontal con el producto centrado verticalmente. |
| **Tablet (iPads)** | ~1.9:1 a 1.3:1 | **1024 x 600 px** o **1024 x 768 px** | Recorte lateral moderado de la imagen. |
| **Móvil (Teléfonos)** | 1:1 o 9:16 (Vertical) | **450 x 400 px** (cuadrada)<br>**450 x 600 px** (vertical) | Recorte lateral severo. Obliga a centrar el sujeto. |

#### ¿Cuál es la mejor opción técnica para este diseño?
La mejor opción técnica es **implementar imágenes adaptativas (responsive images)** mediante el uso de la etiqueta HTML `<picture>` o cargando URLs de imágenes distintas para móvil y escritorio en `contentData.js`. 

Si se debe mantener un solo archivo de imagen para todos los dispositivos, la solución de diseño óptima es usar una **imagen cuadrada 1:1 (1200 x 1200 px)** con el sujeto principal (el ramo de flores) **estrictamente centrado** en un círculo de seguridad del 60% central. Así, el excedente lateral se recortará en escritorio y el superior/inferior en móvil sin perder de vista las flores.

### Análisis Funcional del Carrusel
*   **Altura del Carrusel**: En escritorio, **550px es correcto** porque permite que se asome la siguiente sección, invitando a seguir bajando. En móvil, **400px es excesivo** e interrumpe el flujo de scroll. Debería disminuirse a **300px o 320px** en móviles para que no ocupe toda la pantalla disponible.
*   **Superposición de Texto**: Sí, el texto blanco (`bottom: 60px; left: 60px;`) tapa detalles de las flores en el carrusel. Además, en móvil es muy difícil de leer si el fondo de la imagen es claro.
*   **Transiciones**: El fundido cruzado (`opacity 0.8s`) es adecuado y elegante, pero el intervalo automático de **4 segundos es demasiado rápido** considerando la lentitud de la transición (0.8s). El usuario solo dispone de 3.2s para apreciar la foto de manera estática. Se recomienda aumentar el intervalo a **5 o 6 segundos**.
*   **Mejoras visuales**:
    *   Agregar flechas laterales semitransparentes en hover para navegación manual.
    *   Agregar indicadores de puntos (*dots*) en la parte inferior para mostrar el progreso y permitir saltos directos de slide.
    *   Detener la rotación del carrusel cuando el usuario tenga el cursor encima (`onMouseEnter`).

---

## 3. Revisión Detallada de Secciones

A continuación, analizamos sección por sección lo que funciona, lo que debe mejorar y lo que sobra o falta:

### 1. Header
*   **Qué funciona**: El selector de género es excelente, interactivo y sumamente visual. La sombra al hacer scroll da estabilidad a la barra.
*   **Qué se puede mejorar**: El cambio de padding e inyección de sombra al scroll ocurre de forma instantánea; debería suavizarse con una transición de CSS (`transition: all 0.3s ease`).
*   **Qué sobra**: Ningún elemento.
*   **Qué falta**: Un menú de enlaces de texto rápidos en escritorio (Inicio, Momentos, Catálogo, Contacto) para evitar obligar a los usuarios de PC a desplegar el Sidebar lateral.

### 2. Sidebar (Menú Lateral)
*   **Qué funciona**: Transición de apertura suave, hover interactivo que añade una línea en el lateral y desplaza el texto.
*   **Qué se puede mejorar**: El sidebar de hombre y mujer es idéntico. Podrían incorporarse sutiles detalles cromáticos más marcados según el tema seleccionado.
*   **Qué sobra**: Los iconos duplicados. Las secciones "Momentos" y "Nuestra Esencia" usan exactamente el mismo icono (`fa-gem`).
*   **Qué falta**: El icono de "Nuestra Esencia" debería cambiarse por un corazón (`fa-heart`) o un libro abierto (`fa-book-open`). También falta un enlace directo al teléfono de soporte o WhatsApp destacado.

### 3. Hero (Portada)
*   **Qué funciona**: Animaciones diferidas espectaculares para título, subtítulo y botones.
*   **Qué se puede mejorar**: El contraste del texto en móviles. Si la imagen de fondo contiene rosas claras en la parte superior, el título blanco se pierde.
*   **Qué sobra**: Ningún elemento.
*   **Qué falta**: Un indicador visual animado de "Scroll Down" (por ejemplo, un icono de mouse o flecha rebotando suavemente hacia abajo) en la base para indicar que hay más contenido.

### 4. EmotionalSection (Promesa de Marca)
*   **Qué funciona**: El slogan dinámico en cursiva y tipografía Serif es visualmente imponente en escritorio.
*   **Qué se puede mejorar**: En móvil, las dos imágenes decorativas laterales desaparecen, dejando solo el texto plano en el centro sobre fondo blanco. Esto hace que la sección se sienta vacía y aburrida.
*   **Qué sobra**: Ningún elemento.
*   **Qué falta**: Un fondo sutil texturizado o una ilustración floral muy suave detrás del texto en dispositivos móviles para mantener el interés visual.

### 5. Catalog (Catálogo de Productos)
*   **Qué funciona**: Grilla muy limpia. Las tarjetas tienen un hover exquisito (se elevan y hacen zoom en la foto). Los botones de llamada a la acción en color primario resaltan a la perfección.
*   **Qué se puede mejorar**: Ningún producto tiene precio. Esto genera desconfianza (el usuario piensa que los productos son excesivamente caros o que los precios varían según la persona).
*   **Qué sobra**: Ningún elemento.
*   **Qué falta**: Rango de precios o precios específicos (ej. "Desde $XX" o "$XX.XX") y una etiqueta que mencione "Personalizable" dentro de la propia tarjeta para reforzar la propuesta de valor.

### 6. Testimonials (Testimonios)
*   **Qué funciona**: Las estrellas doradas y el espaciado interno de las tarjetas.
*   **Qué se puede mejorar**: Dos tarjetas se ven asimétricas en pantallas de escritorio grandes (deja demasiado espacio libre).
*   **Qué sobra**: Toda la sección si los testimonios no corresponden a clientes auténticos. Los textos genéricos restan profesionalismo.
*   **Qué falta**: Avatares o fotos de perfil reales de los clientes o enlaces a redes sociales que validen que son personas reales.

### 7. Contact (Sección de Contacto)
*   **Qué funciona**: La transición de color en los botones de redes sociales al hacer hover.
*   **Qué se puede mejorar**: El llamado a la acción es plano y pasivo. No genera sentido de urgencia ni incentiva la consulta inmediata.
*   **Qué sobra**: Enlaces que no tienen destino real.
*   **Qué falta**: Un formulario web directo sencillo de 3 campos (Nombre, Mensaje, WhatsApp) o un mapa interactivo si se cuenta con punto de retiro físico.

### 8. Footer (Pie de Página)
*   **Qué funciona**: Estructura de rejilla de información clara y legible.
*   **Qué se puede mejorar**: La alineación de la información de contacto puede verse apelmazada en dispositivos de pantalla intermedia.
*   **Qué sobra**: Ningún elemento.
*   **Qué falta**: Enlaces a políticas del sitio (FAQ, Envíos y Devoluciones, Cuidados de las flores eternas).

### 9. WhatsAppFloat (Botón Flotante)
*   **Qué funciona**: El efecto de pulso continuo y el color característico que llama la atención de inmediato.
*   **Qué se puede mejorar**: En pantallas pequeñas, el botón flotante puede entorpecer la visualización de la información del pie de página.
*   **Qué sobra**: Ningún elemento.
*   **Qué falta**: Un pequeño globo de texto de ayuda flotante que diga *"¿Buscas asesoría? ¡Chatea con nosotros!"* para capturar a los usuarios indecisos.

---

## 4. Eliminación o Reemplazo de Testimonios

### ¿Es recomendable eliminarla o ocultarla?
**Es muy recomendable ocultarla o reemplazarla temporalmente.** Presentar testimonios genéricos o ficticios es contraproducente para una marca premium. Los usuarios de e-commerce reconocen fácilmente las opiniones genéricas y la falta de autenticidad genera desconfianza.

### Propuesta de 3 Secciones Alternativas

Para rellenar ese espacio con contenido que realmente aporte valor y profesionalidad a la marca, proponemos:

1.  **"El Arte de FLORETTA" (Historia de la Marca & Storytelling)**  
    Una sección interactiva que narre cómo nace el proyecto, la pasión por el diseño hecho a mano y por qué las flores eternas representan sentimientos que no marchitan. Esto justifica los precios de posicionamiento de lujo.
2.  **"Nuestra Propuesta de Valor" (Beneficios Clave)**  
    Una cuadrícula elegante de 3 o 4 columnas con iconos finos que resuman los pilares del servicio:
    *   *Hecho a Mano*: Detalles creados con dedicación artística.
    *   *Preservación Premium*: Flores que conservan su frescura y color durante años sin riego.
    *   *Envío Seguro*: Embalajes diseñados para proteger el producto en su transporte.
    *   *Personalización*: Posibilidad de ajustar colores, bases y notas dedicatorias.
3.  **"Guía de Compra y Envíos" (Eliminación de Dudas)**  
    Un flujograma de 3 pasos sencillos que explique el proceso comercial para reducir la fricción en clientes nuevos:
    *   *Paso 1*: Explora nuestro catálogo y selecciona tu arreglo favorito.
    *   *Paso 2*: Escríbenos por WhatsApp para coordinar colores, empaque y dedicatoria.
    *   *Paso 3*: Realizamos el envío express a tu domicilio en la fecha seleccionada.

#### ¿Cuál es la mejor opción para FLORETTA?
La mejor opción es la **Propuesta de Valor combinada con la Guía de Compra**. Esto educa al consumidor sobre qué son las flores eternas (que no requieren agua pero duran años) y aclara las dudas logísticas de inmediato, acelerando la conversión por WhatsApp.

---

## 5. Recomendaciones de Conversión (WhatsApp Optimizado)

Actualmente, el botón de consulta de WhatsApp es pasivo y utiliza enlaces genéricos que no transmiten información al vendedor.

### Mejoras en Botones y Enlaces Inteligentes
Cada tarjeta de producto debe poseer un **enlace con texto prellenado dinámico**. Cuando el cliente haga clic en "Consultar por WhatsApp", la aplicación de WhatsApp debe abrirse con un mensaje que identifique el interés en el ramo específico:

*   **Texto para el producto "Ramos Eternal Love":**
    > *"¡Hola! Me encantó el ramo *Eternal Love* de la colección de mujer. Quisiera saber la disponibilidad y las opciones de colores para las rosas eternas. ¡Muchas gracias!"*
*   **Texto para el producto "Box Sophistication":**
    > *"Hola Floretta. Me interesa el *Box Sophistication* de la colección de hombre. ¿Me podrían indicar los tiempos de envío y el costo total a domicilio?"*

Esto reduce el esfuerzo de redacción del usuario y permite al vendedor responder de forma inmediata con cotizaciones y fotos del stock disponible.

### Optimizaciones del Embudo Visual

```text
[CATÁLOGO: Tarjeta de Producto]
 ├── Foto del ramo + Precio sugerido ("Desde $45.000")
 ├── Badge visual que destaca: "100% Personalizable"
 └── Botón CTA: "Personalizar en WhatsApp" (Texto prellenado)
```

1.  **Leyendas de Confianza**: Agregar textos pequeños de soporte bajo los botones principales.
    *   *Ejemplo*: *"Respuesta inmediata en menos de 5 minutos"* o *"Envíos express disponibles para hoy"*.
2.  **Etiquetas de Rango de Precio**: Exponer precios referenciales. En lugar de ocultar el precio, colocar un texto elegante que diga: *"Desde $XX.XXX"* o *"Consúltanos presupuesto"*. Omitir precios ahuyenta al usuario moderno.
3.  **WhatsApp Float Interactivo**: Implementar un temporizador de 5 segundos que muestre una mini-burbuja al lado del botón flotante verde que diga: *"¿Tienes dudas? Escríbenos, estamos en línea"*.

---

## 6. Revisión e Ingeniería de Textos (Copywriting)

Los textos actuales son correctos gramaticalmente pero resultan genéricos e impersonales. A continuación, se presenta una propuesta de redacción comercial persuasiva para elevar la conexión emocional de la marca:

### 1. Sección Hero
*   **Tema Mujer**:
    *   *Actual*: "Regala emociones que florecen para siempre" / "Delicadeza hecha detalle"
    *   *Propuesta Premium*: **"Detalles que florecen para toda la vida"** / **"Ramos eternos y arreglos florales hechos a mano, diseñados para inmortalizar tus sentimientos más profundos."**
*   **Tema Hombre**:
    *   *Actual*: "Elegancia pensada para sorprender" / "Detalles con presencia y estilo"
    *   *Propuesta Premium*: **"Distinción y carácter en cada obsequio"** / **"Colección exclusiva de ramos preservados y cajas de diseño masculino, pensados para dejar una huella imborrable."**

### 2. Sección Carrusel (Momentos)
*   **Frases Descriptivas Reemplazadas por Copy Emocional**:
    *   *Actual*: "Ramos Eternos" / "Flores Artesanales" / "Cumpleaños Especiales"
    *   *Propuesta*:
        *   **"Rosas Preservadas: Belleza natural que perdura años sin perder su frescura."**
        *   **"Artesanía Boutique: Cada arreglo es una pieza única modelada a mano."**
        *   **"Aniversarios y Fechas: Regala un testimonio eterno de tu amor."**

### 3. Sección Emocional (Slogan)
*   **Tema Mujer**:
    *   *Actual*: "Hecho a mano con dedicación para regalar sonrisas"
    *   *Propuesta*: **"Fusionamos arte, paciencia y delicadeza para crear detalles eternos que transmiten el mensaje de tu corazón."**
*   **Tema Hombre**:
    *   *Actual*: "Exclusividad y distinción en cada creación"
    *   *Propuesta*: **"Redefinimos el arte de regalar para él, combinando la sobriedad del diseño moderno con la elegancia imperecedera de la naturaleza."**

### 4. Sección Catálogo (Tarjetas de Producto)
*   **Producto "Ramos Eternal Love"**:
    *   *Actual*: "Elegancia que nunca marchita."
    *   *Propuesta*: **"Un majestuoso ramo de rosas eternas que evoca delicadeza y amor incondicional. Perfecto para perdurar en el tocador."**
*   **Producto "Box Sophistication"**:
    *   *Actual*: "Elegancia masculina definida."
    *   *Propuesta*: **"Caja de diseño sobrio con rosas seleccionadas en tonos oscuros y detalles premium, ideal para el escritorio o la oficina."**

### 5. Sección Contacto
*   **Llamado al Cierre**:
    *   *Actual*: "Reserva un Momento Especial" / "Escríbenos para personalizar tu próximo regalo y crear una historia juntos."
    *   *Propuesta*: **"¿Tienes un diseño en mente? Demos vida a tu idea"** / **"Contáctanos hoy por WhatsApp para elegir colores, empaques y dedicatorias personalizadas con la guía de nuestras diseñadoras florales."**

---

## 7. Plan de Mejoras UI/UX Priorizado

### Prioridad Alta (Implementación Inmediata)
1.  **Resolver Bug de Mayúsculas**: Renombrar de inmediato `WhatsappFloat.css` a `WhatsAppFloat.css` para alinearlo con la importación JSX y evitar que falle la compilación del proyecto en entornos de producción (CI/CD).
2.  **Optimizar Contraste Móvil**: Añadir un degradado semi-oscuro en la base del carrusel y del Hero (`linear-gradient(to top, rgba(0,0,0,0.5), transparent)`) para garantizar la total legibilidad de los textos blancos sobre fotos de fondo claras.
3.  **Implementar Textos Prellenados de WhatsApp**: Reemplazar los enlaces genéricos de WhatsApp por URLs con el parámetro `text=` personalizado para cada producto del catálogo.
4.  **Controles de Navegación del Carrusel**: Agregar flechas en los costados y círculos indicadores (dots) en la parte inferior del slider para habilitar la navegación manual.

### Prioridad Media (Recomendado para la Siguiente Versión)
1.  **Compresión y Cambio de Formato de Imágenes**: Convertir las 21 imágenes `.jpg` del proyecto a formato `.webp` de nueva generación y ajustar sus dimensiones máximas, disminuyendo el peso del sitio de ~3MB a menos de 500KB.
2.  **Reemplazo de Testimonios**: Ocultar la sección Testimonials e implementar la sección de "Propuesta de Valor" (iconos descriptivos con beneficios del producto) para consolidar la credibilidad de la marca.
3.  **Parametrización en `contentData.js`**: Reubicar los enlaces y constantes de WhatsApp hardcodeados en el JSX hacia variables globales en el archivo de datos para facilitar cambios futuros de administración.
4.  **Lazy Loading de Imágenes**: Configurar la propiedad nativa de carga diferida en las imágenes inferiores del sitio para optimizar la velocidad de carga inicial de la página.

### Prioridad Baja (Opcional o Estético)
1.  **Menú de Navegación Horizontal en Escritorio**: Agregar enlaces fijos sutiles en el Header que solo se muestren en pantallas de computadoras, facilitando la navegación sin forzar el despliegue del Sidebar.
2.  **Iconos del Sidebar Personalizados**: Cambiar los iconos genéricos duplicados (`fa-gem`) por iconos descriptivos acordes a cada sección.
3.  **Indicador Animado de Scroll**: Colocar una animación minimalista de "deslizar hacia abajo" en la parte baja de la sección Hero.

---

## 8. Propuesta Conceptual: FLORETTA v2.0

Para convertir FLORETTA en una plataforma comercial altamente efectiva, proponemos las siguientes directrices de diseño para la versión 2.0:

### 1. Nuevas Secciones Críticas
*   **"Diseña tu Detalle" (Asistente Interactivo)**: Un bloque visual paso a paso interactivo donde el cliente selecciona de forma guiada: 
    1. El tipo de base (Caja, Ramo envuelto, Domo de vidrio).
    2. El color de las rosas (Rosa, Azul, Rojo, Negro, Blanco).
    3. La tarjeta de dedicatoria. Al finalizar, el botón envía la configuración resumida por WhatsApp.
*   **"Preguntas Frecuentes (FAQ)"**: Un acordeón interactivo de dudas típicas:
    *   *¿Cuánto duran las rosas eternas?* (3 a 5 años con cuidados mínimos).
    *   *¿Requieren agua?* (No, el agua arruina el tratamiento de preservación).
    *   *¿Cómo es el proceso de envío?*
*   **"Garantía Floretta"**: Un espacio que destaque el empaque premium anticaídas, la autenticidad de las flores preservadas y la puntualidad en entregas especiales.

### 2. Mejoras Estéticas Premium
*   **Glassmorphism Avanzado**: Incrementar los efectos de translucidez mediante `backdrop-filter: blur(15px)` en el header y sidebar con bordes ultrafinos de `1px solid rgba(255,255,255,0.2)`.
*   **Micro-interacciones**: Agregar un destello metálico o brillo dorado de barrido en los botones principales al hacer hover (`transition` con gradientes dinámicos).
*   **Formatos de Imagen Asimétricos**: Integrar marcos orgánicos redondeados o cortes asimétricos artísticos en las fotos para evocar un sentimiento artesanal y de autor.

### 3. Estrategia de Confianza y Conversión
*   **Prueba Social**: Mostrar capturas de pantalla organizadas estéticamente de conversaciones reales de agradecimiento de clientes en WhatsApp, o integrar un feed de Instagram real con fotos de personas sosteniendo sus ramos eternos.
*   **Precios Claros**: Exponer un rango transparente (ej. "Ramos desde $35 USD" o precios fijos del catálogo). Ocultar precios en productos estandarizados aleja al comprador impulsivo.

---

## 9. Calificación Final de la Interfaz

Evaluamos el estado actual del proyecto asignando una calificación fundamentada de 1 a 10:

*   **Diseño Visual: 8.5/10**  
    *Justificación*: La elección tipográfica, la limpieza de espacios y el uso de los dos temas mujer/hombre son sobresalientes. Se siente sofisticada y lujosa.
*   **Experiencia de Usuario (UX): 7.0/10**  
    *Justificación*: Penalizado por la falta de interactividad en el carrusel de imágenes y el uso de un menú lateral restrictivo para PC en lugar de ofrecer enlaces rápidos directos.
*   **Conversión: 6.0/10**  
    *Justificación*: Débil. Las llamadas a la acción de WhatsApp no están prellenadas dinámicamente, la ausencia de precios referenciales en el catálogo frena el interés y los CTAs de contacto son demasiado pasivos.
*   **Identidad de Marca: 9.0/10**  
    *Justificación*: Fuerte. El sistema de doble género y la estética pastel/azul le dan una personalidad distintiva clara, perfectamente alineada con la propuesta de una boutique de autor.
*   **Profesionalismo: 8.0/10**  
    *Justificación*: El código y la maquetación visual lucen limpios y alineados con estándares modernos. La organización de estilos y datos es muy prolija.
*   **Potencial Comercial: 9.5/10**  
    *Justificación*: Altísimo. El mercado de regalos premium y flores preservadas (ramos eternos) posee altos márgenes de ganancia. Si se corrigen las deficiencias de conversión de WhatsApp y optimización de imágenes, el sitio es una herramienta de ventas de alto rendimiento.
