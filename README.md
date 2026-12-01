# Portafolio web

Portafolio personal construido con Next.js, React, TypeScript, Tailwind CSS y Prisma. Incluye secciones de proyectos, habilidades y educación, un asistente de IA y un formulario de contacto.

## Requisitos

- Node.js compatible con Next.js 16
- npm
- PostgreSQL para los datos persistentes

## Configuración local

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Copia `.env.example` a `.env` y completa las variables de entorno. No subas `.env` ni claves privadas al repositorio.

3. Genera el cliente de Prisma:

   ```bash
   npx prisma generate
   ```

4. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `DATABASE_URL` | Conexión de la aplicación a PostgreSQL |
| `DIRECT_URL` | Conexión directa de Prisma a PostgreSQL |
| `GEMINI_API_KEY` | Clave de Google Gemini para el asistente de IA |
| `RESEND_API_KEY` | Opcional: envío de correo mediante Resend |
| `EMAIL_USER` | Opcional: usuario para SMTP de Gmail |
| `EMAIL_PASS` | Opcional: contraseña de aplicación para SMTP de Gmail |

El envío SMTP también acepta `SMTP_USER`, `SMTP_PASS` o `GMAIL_APP_PASSWORD`. Si no se configura un proveedor de correo, el formulario conserva enlaces para abrir un mensaje en el cliente de correo.

## Estructura

```text
prisma/                 Esquema y datos iniciales de Prisma
public/                 Imágenes y recursos estáticos
src/
  app/                  Página principal, estilos y rutas de API
  components/           Secciones y componentes de interfaz
  lib/                  Cliente de Prisma
  repositories/         Acceso a datos
  schemas/              Validación de solicitudes
  services/             Lógica de negocio e integraciones
```

### Rutas de API

| Ruta | Método | Descripción |
| --- | --- | --- |
| `/api/portfolio` | `GET` | Obtiene los datos del portafolio |
| `/api/contact` | `POST` | Valida y procesa mensajes del formulario |
| `/api/chat` | `POST` | Procesa mensajes del asistente de IA |

## Comandos

```bash
npm run dev       # Servidor local
npm run lint      # Análisis estático con ESLint
npm run build     # Compilación de producción
npm run start     # Servidor de producción
```

La aplicación ofrece datos de portafolio de respaldo cuando la base de datos no está disponible. Las rutas de contacto y chat necesitan sus integraciones configuradas para completar todas sus funciones.
