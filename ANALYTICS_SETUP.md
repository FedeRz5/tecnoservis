# 📊 Guía de Configuración de Analytics

Esta guía te ayudará a configurar el seguimiento de tráfico web para Tecnoservis usando **Google Analytics 4** y **Microsoft Clarity**.

---

## 🎯 ¿Qué vas a poder ver?

### Google Analytics 4 (Principal)
- ✅ **Visitantes en tiempo real**: Cuántas personas están en tu sitio ahora
- ✅ **Visitas totales**: Tráfico diario, semanal, mensual
- ✅ **Páginas más visitadas**: Qué secciones interesan más
- ✅ **Origen del tráfico**: De dónde vienen (Google, Facebook, directo)
- ✅ **Ubicación geográfica**: De qué ciudades/países visitan
- ✅ **Dispositivos**: Móvil, tablet o computadora
- ✅ **Duración de sesiones**: Cuánto tiempo permanecen

### Microsoft Clarity (Complementario - Opcional)
- ✅ **Mapas de calor**: Dónde hacen clic los usuarios
- ✅ **Grabaciones de sesiones**: Ver cómo navegan los usuarios
- ✅ **Análisis de scroll**: Hasta dónde desplazan la página
- ✅ **Dead clicks**: Detectar frustraciones de usuarios

---

## 📋 Paso 1: Configurar Google Analytics 4

### 1.1 Crear Cuenta de Google Analytics

1. Ve a **https://analytics.google.com/**
2. Haz clic en **"Comenzar a medir"** o **"Crear cuenta"**
3. Configura tu cuenta:
   - **Nombre de la cuenta**: `Tecnoservis`
   - Acepta los términos y condiciones
4. Configura tu propiedad:
   - **Nombre de la propiedad**: `Sitio Web Tecnoservis`
   - **Zona horaria**: `(GMT-3:00) Argentina`
   - **Moneda**: `Peso argentino (ARS)`
5. Ingresa información de tu empresa:
   - **Categoría**: `Servicios industriales`
   - **Tamaño de la empresa**: Selecciona el apropiado
6. Selecciona objetivos empresariales:
   - ✅ Generar clientes potenciales
   - ✅ Examinar el comportamiento del usuario

### 1.2 Obtener tu ID de Medición

1. Después de crear la propiedad, verás la pantalla de **"Flujo de datos"**
2. Haz clic en **"Web"**
3. Configura tu flujo de datos web:
   - **URL del sitio web**: `https://tecnoservis.com.ar`
   - **Nombre del flujo**: `Sitio Web Principal`
4. Haz clic en **"Crear flujo"**
5. **COPIA el ID de medición** que aparece en la parte superior
   - Formato: `G-XXXXXXXXXX` (ejemplo: `G-ABC123DEF4`)

### 1.3 Configurar en tu Sitio

1. Crea un archivo `.env.local` en la raíz del proyecto
2. Pega tu ID de medición:

```bash
# .env.local
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

3. **¡Listo!** Google Analytics ya está funcionando

### 1.4 Verificar que Funciona

1. Abre tu sitio web en un navegador
2. Ve a Google Analytics → **Informes** → **Tiempo real**
3. Deberías ver **1 usuario activo** (tú mismo)
4. Si aparece, ¡está funcionando! 🎉

---

## 📋 Paso 2: Configurar Microsoft Clarity (Opcional pero Recomendado)

### 2.1 Crear Proyecto en Clarity

1. Ve a **https://clarity.microsoft.com/**
2. Haz clic en **"Sign in"** (puedes usar cuenta Microsoft, Google, o Facebook)
3. Haz clic en **"+ New project"**
4. Configura tu proyecto:
   - **Name**: `Tecnoservis Website`
   - **Website URL**: `https://tecnoservis.com.ar`
   - **Site category**: `Business Services`
5. Haz clic en **"Add new project"**

### 2.2 Obtener tu Project ID

1. Después de crear el proyecto, verás el código de instalación
2. En la sección **"Install tracking code"**, busca una línea como:
   ```javascript
   clarity("init", "abc123def4");
   ```
3. **COPIA solo el código entre comillas** (ejemplo: `abc123def4`)

### 2.3 Configurar en tu Sitio

1. Agrega tu Project ID al archivo `.env.local`:

```bash
# .env.local
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_CLARITY_PROJECT_ID=abc123def4
```

2. **¡Listo!** Microsoft Clarity ya está funcionando

### 2.4 Verificar que Funciona

1. Abre tu sitio web en un navegador
2. Ve a Microsoft Clarity → Tu proyecto
3. Espera 2-3 minutos
4. Deberías ver datos en **"Dashboard"**
5. Si aparecen, ¡está funcionando! 🎉

---

## 🚀 Desplegar los Cambios

### Si usas Vercel, Netlify u otro hosting:

1. Ve a tu panel de hosting
2. Busca **"Environment Variables"** o **"Variables de entorno"**
3. Agrega las variables:
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-XXXXXXXXXX`
   - `NEXT_PUBLIC_CLARITY_PROJECT_ID` = `abc123def4`
4. Redeploya tu sitio

### Si usas servidor propio:

1. Asegúrate de tener el archivo `.env.local` en producción
2. Reinicia tu aplicación Next.js

---

## 📊 Cómo Ver las Estadísticas

### Google Analytics
1. Ve a **https://analytics.google.com/**
2. Selecciona tu propiedad "Sitio Web Tecnoservis"
3. Navega por las secciones:
   - **Tiempo real**: Ver visitantes en vivo
   - **Informes** → **Adquisición**: Ver de dónde vienen
   - **Informes** → **Interacción**: Ver qué páginas visitan
   - **Informes** → **Datos demográficos**: Ver ubicación, edad, dispositivos

### Microsoft Clarity
1. Ve a **https://clarity.microsoft.com/**
2. Haz clic en tu proyecto
3. Explora:
   - **Dashboard**: Resumen general
   - **Recordings**: Ver grabaciones de usuarios
   - **Heatmaps**: Ver mapas de calor

---

## 📱 Configurar Alertas (Recomendado)

### Google Analytics - Alertas por Email

1. En Google Analytics, ve a **Admin** → **Alertas personalizadas**
2. Crea alertas para:
   - Picos de tráfico
   - Caídas de tráfico
   - Nuevas conversiones (contactos)

### Clarity - Reportes Semanales

1. En Clarity, ve a **Settings** → **Notifications**
2. Activa **Weekly email summary**

---

## 🔍 Eventos Personalizados (Avanzado)

El código ya incluye funciones para rastrear eventos personalizados. Por ejemplo:

### Rastrear clics en botones de contacto

```typescript
import { event } from "@/lib/analytics"

// Al hacer clic en "Contactar"
event({
  action: "click",
  category: "Contact",
  label: "WhatsApp Button",
})
```

### Rastrear visualización de servicios

```typescript
event({
  action: "view",
  category: "Services",
  label: "Mantenimiento Industrial",
})
```

---

## ❓ Preguntas Frecuentes

### ¿Cuánto tardan en aparecer los datos?
- **Google Analytics**: 24-48 horas para informes completos (tiempo real es instantáneo)
- **Microsoft Clarity**: 2-5 minutos

### ¿Es gratis?
Sí, ambos servicios son **100% gratuitos** sin límites.

### ¿Afecta la velocidad del sitio?
No significativamente. Los scripts se cargan de forma asíncrona.

### ¿Cumple con GDPR/Privacidad?
Sí, pero para estar 100% en regla deberías agregar un banner de cookies. Por ahora, estos servicios respetan la privacidad básica.

### ¿Qué pasa si no configuro las variables?
El sitio funciona normal, simplemente no se rastreará el tráfico.

---

## 📞 Soporte

Si tienes problemas con la configuración:

1. **Google Analytics**: https://support.google.com/analytics
2. **Microsoft Clarity**: https://docs.microsoft.com/clarity
3. **Tu desarrollador**: Contactar para asistencia técnica

---

**¡Listo! Ahora podrás ver exactamente cuánta gente visita tu sitio y cómo interactúan con él.** 🎉
