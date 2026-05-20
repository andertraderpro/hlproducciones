# HL PRODUCCIONES

Web premium en HTML, CSS y JavaScript para catalogo artistico, conceptos visuales, galeria multimedia, reservas y panel administrativo.

## Archivos principales

```txt
index.html                 Web comercial principal
admin.html                 Panel administrativo inicial
thanks.html                Confirmacion de reserva
404.html                   Pagina de error
assets/css/styles.css      Estilos premium responsivos
assets/js/main.js          Contenido, animaciones, modales, reservas y admin
server.js                  Servidor Node para Railway
data/bookings.json         Reservas guardadas por el servidor
Procfile                   Comando compatible con Railway
railway.json               Configuracion de deploy Railway
robots.txt                 SEO
sitemap.xml                SEO
supabase/schema.sql        Modelo futuro de base de datos
```

## Correr localmente

Con Node instalado:

```bash
npm run dev
```

Abre `http://localhost:3000`.

Tambien puedes abrir `index.html` directamente, pero las reservas se guardaran en `localStorage`. Con `server.js`, las reservas se guardan en `data/bookings.json`.

## Subir a GitHub

```bash
git init
git add .
git commit -m "Crear web HL Producciones"
git branch -M main
git remote add origin https://github.com/USUARIO/hl-producciones.git
git push -u origin main
```

## Publicar en Railway

1. Crea un nuevo proyecto en Railway.
2. Conecta el repositorio de GitHub.
3. Railway detectara Node por `package.json`.
4. El comando de inicio ya esta listo: `node server.js`.
5. Cuando Railway entregue la URL publica, actualiza `sitemap.xml`, `robots.txt` y los Open Graph si ya tienes dominio final.

## Siguiente etapa recomendada

- Cambiar imagenes externas por assets propios en Cloudinary.
- Proteger `admin.html` con login.
- Conectar Supabase usando `supabase/schema.sql`.
- Agregar notificaciones por correo o WhatsApp CRM cuando llegue una reserva.
