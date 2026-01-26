# 📊 Guía Simple de Cloudflare Web Analytics

**Cloudflare Web Analytics es 100% GRATIS, sin límites, y mucho más simple que Google Analytics.**

---

## ✅ ¿Qué podrás ver?

- **Visitantes totales**: Cuánta gente visita tu sitio
- **Páginas visitadas**: Qué páginas son más populares
- **Ubicación**: De qué países/ciudades vienen
- **Dispositivos**: Móvil, tablet o computadora
- **Navegadores**: Chrome, Safari, Firefox, etc.
- **Tráfico en tiempo real**: Visitantes actuales

**Dashboard súper simple** - perfecto para personas no técnicas.

---

## 🚀 Configuración (5 minutos)

### Paso 1: Crear Cuenta en Cloudflare

1. Ve a **https://dash.cloudflare.com/sign-up**
2. **Ingresa tu email** del trabajo
3. **Crea una contraseña**
4. **Verifica tu email** (revisa tu bandeja de entrada)
5. **Inicia sesión** en https://dash.cloudflare.com/

---

### Paso 2: Crear Sitio de Analytics

1. Una vez dentro del dashboard, busca en el menú lateral izquierdo: **"Analytics & Logs"** o **"Web Analytics"**
2. Haz clic en **"Web Analytics"**
3. Haz clic en **"Add a site"** o **"Agregar un sitio"**
4. Completa:
   - **Hostname**: `tecnoservis.com.ar` (o tu dominio real)
   - **Automatic setup**: Desmarca esta opción ✗
5. Haz clic en **"Done"** o **"Listo"**

---

### Paso 3: Copiar tu Token

Después de crear el sitio, verás una pantalla con el código de instalación.

Busca una línea como esta:
```html
<script defer src='https://static.cloudflareinsights.com/beacon.min.js'
        data-cf-beacon='{"token": "abc123def456xyz"}'></script>
```

**COPIA SOLO EL TOKEN** que está entre las comillas después de `"token":`

Ejemplo: `abc123def456xyz`

---

### Paso 4: Agregar el Token al Proyecto

1. Abre el archivo **`.env.local`** en la raíz del proyecto
2. Pega tu token:

```bash
NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN=abc123def456xyz
```

3. **Guarda el archivo**

---

### Paso 5: Desplegar

#### Si usas Vercel, Netlify, u otro hosting:

1. Ve al panel de tu hosting
2. Busca **"Environment Variables"** o **"Variables de entorno"**
3. Agrega:
   - **Nombre**: `NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN`
   - **Valor**: Tu token (ejemplo: `abc123def456xyz`)
4. Redeploya tu sitio

#### Si usas servidor propio:

1. Asegúrate de tener el archivo `.env.local` en producción
2. Reinicia la aplicación

---

## 📊 Cómo Ver las Estadísticas

1. Ve a **https://dash.cloudflare.com/**
2. Haz clic en **"Analytics & Logs"** → **"Web Analytics"**
3. Selecciona tu sitio: **tecnoservis.com.ar**
4. **¡Listo!** Verás todas las estadísticas

### El Dashboard Muestra:

- 📈 **Gráfico de visitantes** por día/semana/mes
- 🌍 **Mapa mundial** con ubicaciones de visitantes
- 📱 **Dispositivos** más usados
- 🔗 **Páginas más visitadas**
- 🚀 **Rendimiento del sitio** (velocidad de carga)

---

## 🎯 Verificar que Funciona

1. Abre tu sitio web: `https://tecnoservis.com.ar`
2. Espera **2-3 minutos**
3. Ve a Cloudflare Dashboard → Web Analytics
4. Deberías ver **tu visita registrada** en "Visitantes"
5. Si aparece, **¡está funcionando!** 🎉

---

## ✅ Ventajas de Cloudflare vs Google Analytics

| Característica | Cloudflare | Google Analytics |
|----------------|-----------|------------------|
| **Precio** | 100% Gratis | Gratis |
| **Límites** | Sin límites | Sin límites |
| **Configuración** | 5 minutos | 15-20 minutos |
| **Dashboard** | Muy simple | Complejo |
| **Cuenta requerida** | Solo email | Cuenta Google |
| **Cookies** | No usa cookies | Usa cookies |
| **Privacidad** | Privacy-first | Menos privado |
| **Para no técnicos** | ✅ Perfecto | ❌ Complicado |

---

## 📱 App Móvil (Opcional)

Cloudflare tiene app móvil para ver estadísticas desde tu teléfono:

- **iOS**: https://apps.apple.com/app/cloudflare/id1542013827
- **Android**: https://play.google.com/store/apps/details?id=com.cloudflare.app

---

## ❓ Preguntas Frecuentes

### ¿Es realmente gratis?
Sí, **100% gratis sin límites** de tráfico o tiempo.

### ¿Cuánto tardan en aparecer los datos?
Entre **2-5 minutos** después de visitar el sitio.

### ¿Necesito dominio en Cloudflare?
**No**, puedes usar Web Analytics sin tener tu dominio en Cloudflare.

### ¿Afecta la velocidad del sitio?
No, el script es súper liviano (< 2KB) y se carga de forma asíncrona.

### ¿Es compatible con GDPR?
Sí, Cloudflare Web Analytics es **privacy-first** y no usa cookies.

### ¿Puedo compartir el acceso con mi cliente?
Sí, puedes invitar usuarios desde el dashboard de Cloudflare.

---

## 🔐 Compartir Acceso con el Cliente

1. En Cloudflare Dashboard, ve a **"Manage Account"** → **"Members"**
2. Haz clic en **"Invite"**
3. Ingresa el **email del cliente**
4. Selecciona permisos: **"Analytics Read"** (solo lectura)
5. El cliente recibirá un email de invitación
6. **¡Listo!** El cliente puede ver sus propias estadísticas

---

## 📞 Soporte

- **Documentación oficial**: https://developers.cloudflare.com/analytics/web-analytics/
- **Soporte Cloudflare**: https://support.cloudflare.com/

---

**¡Listo! Ahora tu cliente podrá ver cuánta gente visita su sitio de forma simple y clara.** 🎉
