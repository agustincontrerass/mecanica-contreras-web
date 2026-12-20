# Sitio web · Mecánica Contreras

Taller mecánico en Ruta 259 km 43, Trevelin, Chubut. Lo que se publica en internet es **solo la carpeta `sitio`** (Vercel la publica sola con cada cambio que se guarda acá).

```
sitio/
├─ index.html          textos y secciones de la página
├─ css/estilos.css     colores, letras y diseño
├─ js/datos.js         ★ PRECIOS, TIEMPOS, SERVICIOS y WhatsApp (lo que más vas a editar)
├─ js/cotizador.js     funcionamiento del cotizador (no hace falta tocarlo)
├─ img/                fotos y logo
├─ favicon.svg         iconito de la pestaña del navegador
├─ 404.html            página de "no encontrado"
└─ robots.txt          permite que Google indexe el sitio
vercel.json            le dice a Vercel que publique la carpeta sitio
```

## Editar desde el navegador
Abrir el archivo acá en GitHub, tocar el lápiz (Edit), cambiar y apretar **Commit changes**. En uno o dos minutos el cambio está en línea.

- **Precios**: en `sitio/js/datos.js`, cambiar `precio:null` por el número sin puntos. Ej.: `precio:45000`. Con `null` muestra "A consultar".
- **Recargo por tipo de vehículo**: en el mismo archivo, `ajuste:1.2` = 20 % más que un auto.
- **Textos "a completar"** (resaltados en amarillo): en `sitio/index.html`, buscar `class="falta"` y reemplazar todo el `<span ...>...</span>` por el texto real.
- **Logo**: subir `logo.png` a `sitio/img/` y en `index.html` buscar el comentario `LOGO:` (ahí está la instrucción).

Colores de marca: azul `#1F3A5F`, rojo `#D7262E`. Tipografías: Montserrat (títulos) y Open Sans (texto).
