# Web de Clave de Duero

Web de una sola página del campamento musical **Clave de Duero** (San Esteban de Gormaz, Soria).
Está hecha con HTML, CSS y un poco de JavaScript, sin frameworks ni programas que instalar,
y se publica sola en **Netlify** cada vez que se guarda un cambio en este repositorio de GitHub.

---

## Qué hay en cada sitio

| Archivo o carpeta | Para qué sirve |
|---|---|
| `index.html` | **La página principal. Aquí están todos los textos y precios.** |
| `aviso-legal.html`, `privacidad.html`, `cookies.html` | Páginas legales (solo estructura, con marcadores). |
| `gracias.html` | Se muestra tras enviar el formulario si el navegador tiene JavaScript desactivado. |
| `404.html` | Página de "no encontrada". |
| `css/estilos.css` | Diseño: colores, tamaños, márgenes. |
| `js/main.js` | Menú del móvil y envío del formulario. No hace falta tocarlo. |
| `img/` | Fotos, logo, favicon e imagen para compartir. |
| `fuentes/` | Tipografías Fraunces y Nunito Sans (alojadas aquí, sin llamar a Google). |
| `recursos/` | El PDF de identidad visual (no se publica en la web). |
| `netlify.toml` | Configuración de Netlify. No hace falta tocarlo. |

---

## Cómo cambiar algo (sin instalar nada)

Todo se hace desde la web de GitHub:

1. Entra en el repositorio `clavededuero/campamento` en github.com.
2. Pulsa el archivo que quieras cambiar (normalmente `index.html`).
3. Pulsa el **lápiz** (Edit this file), arriba a la derecha.
4. Busca el texto con `Ctrl + F` (en Mac, `Cmd + F`), cámbialo y respeta las etiquetas que lo rodean
   (lo que va entre `<` y `>`).
5. Pulsa **Commit changes…** → escribe una frase corta de qué has cambiado → **Commit changes**.
6. En uno o dos minutos, Netlify publica la web con el cambio.

Si algo sale mal, en GitHub puedes ver el historial de cada archivo (**History**) y volver a una versión anterior.
En Netlify (pestaña **Deploys**) también puedes volver a publicar una versión anterior con un clic.

### Textos
Están en `index.html`, ordenados por secciones con comentarios grandes como este:
```
<!-- ============================================================
     3. DOS MANERAS DE VIVIR EL VERANO (los dos programas)
     ============================================================ -->
```

### Precios
Busca `precio__cifra` en `index.html` (salen 3: 500 €, 250 € y 125 €).
**Cambia también el precio en los "datos estructurados"**, al principio del archivo, en el bloque
`"offers"` (es lo que leen Google y otros buscadores): `"price": "500"`.

### Marcadores pendientes
Todo lo que falta por rellenar está entre corchetes, como `[EDADES CAMPAMENTO MUSICAL]`.
Busca `[` en cada archivo para encontrarlos.

### Preguntas frecuentes
Cada pregunta es un bloque así. Para añadir otra, copia un bloque entero y cambia el texto:
```html
<details>
  <summary>¿Qué hay que llevar?</summary>
  <div class="respuesta"><p>Aquí la respuesta.</p></div>
</details>
```

### Colores
Al principio de `css/estilos.css` (bloque `:root`). Cambiando un color ahí, cambia en toda la web.

---

## Cómo cambiar las fotos

Ahora hay **fotos provisionales** (recuadros color arena con la descripción de la foto que debe ir).
Cada foto existe en dos tamaños, para que en el móvil se descargue la pequeña:

| Foto | Archivos | Proporción |
|---|---|---|
| Portada | `img/portada-1200.webp` y `img/portada-600.webp` | 6:5 (1200 × 1000 y 600 × 500 px) |
| San Esteban | `img/san-esteban-1200.webp` y `img/san-esteban-600.webp` | 4:3 (1200 × 900 y 600 × 450 px) |

Pasos:
1. Abre **https://squoosh.app** (gratis, funciona en el navegador, la foto no sale de tu ordenador).
2. Arrastra la foto. Abajo a la derecha: **Resize** → ancho 1200 (marca "Maintain aspect ratio"
   y recorta antes si hace falta para la proporción de la tabla); formato **WebP**, calidad 75–80.
   Descarga. Repite con ancho 600.
3. Renombra los archivos exactamente como en la tabla.
4. En GitHub, entra en la carpeta `img` → **Add file** → **Upload files** → arrástralos → **Commit changes**.
   Al tener el mismo nombre, sustituyen a los provisionales.
5. En `index.html`, actualiza el texto `alt="…"` de esa foto: una frase que describa lo que se ve
   (lo leen las personas ciegas y los buscadores).

Criterios de la identidad visual: fotos espontáneas y reales, luz natural, ensayos y juegos reales,
el río al fondo. Nada de poses, bancos de imágenes ni filtros.
Y recordad: necesitáis **autorización de imagen** de las familias para publicar fotos de menores.

### Imagen para compartir (WhatsApp, redes)
Es `img/compartir.jpg` (1200 × 630 px). Si la cambias, mantén ese tamaño y ese nombre.

---

## Formulario «Avísame»

Funciona con **Netlify Forms** (incluido en Netlify, sin otro servicio).
Las respuestas se ven en Netlify → tu proyecto → **Forms** → `avisame`, y se pueden descargar en CSV.
Para recibir cada respuesta por correo, ver «Avisos por correo» más abajo.

Solo funciona en la web publicada en Netlify; si abres `index.html` en tu ordenador, el envío fallará (es normal).

---

## Publicar en Netlify (una sola vez)

1. Entra en **https://app.netlify.com/signup** → **Sign up with GitHub** con la cuenta `clavededuero`.
   Elige el plan **Free** (gratuito).
2. **Add new project** → **Import an existing project** → **GitHub** → autoriza a Netlify
   → elige `clavededuero/campamento`.
3. En la configuración: rama `main`, *Build command* **vacío**, *Publish directory* `.` (un punto).
   Pulsa **Deploy**.
4. En un minuto tendrás la web en una dirección como `algo-raro.netlify.app`.
   Para cambiarla: **Project configuration** → **Change project name** → `clavededuero`
   (quedará `clavededuero.netlify.app`, si está libre).
5. **Activar formularios**: menú **Forms** → **Enable form detection**. Después, en **Deploys** →
   **Trigger deploy** → **Deploy project**, para que Netlify detecte el formulario.

### Avisos por correo
**Project configuration** → **Notifications** → **Emails and webhooks** →
**Form submission notifications** → **Add notification** → **Email notification** →
evento *New form submission*, formulario `avisame`, correo `clavededuero@gmail.com` → **Save**.
Revisa la carpeta de spam de Gmail la primera vez y marca el aviso como «No es spam».

### Consumo del plan gratuito
El plan gratuito de Netlify funciona con un saldo mensual de «créditos»: cada publicación y cada
envío de formulario consume un poco. Para esta web debería bastar de sobra, pero puedes vigilarlo en
**Team settings** → **Billing / Usage**. Si un mes hacéis muchos cambios, agrupadlos.

---

## Conectar un dominio propio (por ejemplo clavededuero.es)

1. **Compra el dominio** en un registrador español, por ejemplo DonDominio o Dinahosting
   (un `.es` cuesta aproximadamente 8–15 € al año; comprueba precio y disponibilidad en su web).
   Para un `.es` te pedirán el NIF del titular (el de la asociación).
2. En Netlify: **Domain management** → **Add a domain** → escribe `clavededuero.es` → **Verify** → **Add domain**.
3. Netlify te ofrecerá dos maneras. La más sencilla:
   - **Usar Netlify DNS**: Netlify te muestra 4 «servidores de nombres» (nameservers).
     En el panel del registrador, busca «Servidores DNS» / «Nameservers», elige «personalizados»
     y pega los 4 de Netlify. Guarda.
   - *Alternativa*, si prefieres dejar los DNS en el registrador: crea un registro **A** para `@`
     apuntando a `75.2.60.5` y un registro **CNAME** para `www` apuntando a `clavededuero.netlify.app`.
     (Comprueba estos valores en la pantalla de Netlify, que es la que manda.)
4. Espera: el cambio puede tardar de unos minutos a 48 horas.
5. Netlify activa el **HTTPS** (candado) gratis y solo. Si no, en **Domain management** → **HTTPS**
   → **Verify DNS configuration** → **Provision certificate**.
6. **Último paso**: sustituye `[DOMINIO]` por `clavededuero.es` en `index.html`, `robots.txt` y `sitemap.xml`
   (son las direcciones que usan Google y WhatsApp).

---

## Privacidad, cookies y analítica

- La web **no instala cookies** ni usa analítica, por eso no necesita banner de cookies.
- Las fuentes están alojadas en la propia web (no se llama a Google Fonts).
- Si algún día queréis contar visitas sin cookies, opciones gratuitas: **GoatCounter** o
  **Cloudflare Web Analytics**. Antes de añadirlas, revisad la política de cookies y privacidad.
- Los correos del formulario se guardan en Netlify (empresa de EE. UU.) y los avisos llegan a Gmail:
  tenedlo en cuenta al redactar la política de privacidad.
