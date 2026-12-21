# Configuración de cuentas reales (Google + código de verificación por correo)

La web de **PERSONAL LIBRARY** funciona de inmediato en modo local en el navegador. Para activar **cuentas reales en la nube**, **registro con código OTP de 6 dígitos al correo** y **acceso con Google (Gmail)**, conecta un proyecto gratuito de [Supabase](https://supabase.com):

## 1. Crear proyecto y tablas
1. Crea un proyecto gratuito en https://supabase.com.
2. Ve a **SQL Editor**, pega todo el contenido de `supabase/schema.sql` y pulsa **Run**.

## 2. Activar código de verificación de 6 dígitos por correo (OTP)
1. Ve a **Authentication → Sign In / Providers → Email**.
2. Asegúrate de tener **Confirm email** activado.
3. Ve a **Authentication → Emails → Templates → Confirm signup** y cambia el enlace por el código de 6 dígitos usando `{{ .Token }}`:
   ```html
   <h2>Bienvenido a PERSONAL LIBRARY</h2>
   <p>Tu código de verificación de seguridad es:</p>
   <h1 style="letter-spacing: 6px; color: #B28B58;">{{ .Token }}</h1>
   <p>Ingresa este código en la página para confirmar tu cuenta.</p>
   ```

## 3. Activar inicio de sesión y registro con Google (Gmail)
1. En **Google Cloud Console**, crea un cliente OAuth 2.0 (tipo *Aplicación web*).
2. En **Authorized redirect URIs**, agrega la URL de callback que te muestra Supabase en **Authentication → Providers → Google** (`https://<tu-proyecto>.supabase.co/auth/v1/callback`).
3. Pega el **Client ID** y **Client Secret** en Supabase → **Authentication → Providers → Google**.
4. En Supabase → **Authentication → URL Configuration**, agrega:
   - **Site URL:** `https://brewin-123.github.io/personal-library/`
   - **Redirect URLs:** `https://brewin-123.github.io/personal-library/`

## 4. Conectar las variables en el build web
Crea `.env` dentro de `personal-library-web/` (o agrégalas como secrets en GitHub Actions):
```env
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU-ANON-KEY
```
Recompila con `npm.cmd run build` y vuelve a desplegar. A partir de ese momento:
- Cada usuario se registra con **Nombre + Correo + Contraseña** y recibe un **código real de 6 dígitos** en su correo.
- También puede usar **Continuar con Google (Gmail)**.
- Todos sus libros, sesiones, diario, compras, metas y preferencias quedan guardados de forma privada en **PostgreSQL (RLS)** asociados a su cuenta.
