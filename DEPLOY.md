# 🚀 Despliegue en Netlify - Presentación Angular

## 📋 Configuración para Netlify

### 1. **Configuración del Build**

**Comando de Build:** `npm run build`
**Directorio de Publicación:** `dist/Precentacion-InyeccionEnAngular`

### 2. **Variables de Entorno**

No se requieren variables de entorno especiales para esta aplicación.

### 3. **Configuración de Redirecciones**

La aplicación está configurada como SPA (Single Page Application) con:

- Archivo `_redirects` para manejar rutas de Angular
- Configuración en `netlify.toml` para redirecciones

### 4. **Estructura del Proyecto**

```
Precentacion-InyeccionEnAngular/
├── src/
│   ├── app/
│   │   ├── components/
│   │   ├── services/
│   │   └── models/
│   └── ...
├── netlify.toml          # Configuración de Netlify
├── _redirects           # Redirecciones para SPA
└── package.json
```

## 🛠️ Pasos para Desplegar

### Opción 1: Despliegue desde Git (Recomendado)

1. **Subir a GitHub/GitLab:**

   ```bash
   git add .
   git commit -m "Configuración para Netlify"
   git push origin main
   ```

2. **Conectar en Netlify:**
   - Ir a [netlify.com](https://netlify.com)
   - "New site from Git"
   - Conectar tu repositorio
   - Configuración automática con `netlify.toml`

### Opción 2: Despliegue Manual

1. **Build Local:**

   ```bash
   npm run build
   ```

2. **Subir a Netlify:**
   - Arrastrar carpeta `dist/Precentacion-InyeccionEnAngular`
   - A Netlify Drag & Drop

## ⚙️ Configuración Avanzada

### Headers de Seguridad

- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- X-Content-Type-Options: nosniff

### Caché Optimizado

- Assets estáticos: 1 año
- HTML: Sin caché (must-revalidate)

## 🔧 Troubleshooting

### Error: "Cannot find module"

- Verificar que `node_modules` esté en el repositorio
- O configurar "Install dependencies" en Netlify

### Error: "Build failed"

- Verificar versión de Node.js (18+)
- Revisar logs de build en Netlify

### Rutas no funcionan

- Verificar archivo `_redirects`
- Comprobar configuración de SPA en `netlify.toml`

## 📱 Características del Despliegue

- ✅ **SPA Routing:** Todas las rutas funcionan correctamente
- ✅ **Responsive:** Optimizado para móviles y desktop
- ✅ **Performance:** Assets optimizados y caché configurado
- ✅ **Seguridad:** Headers de seguridad configurados
- ✅ **HTTPS:** Automático en Netlify

## 🌐 URL de Producción

Una vez desplegado, tu presentación estará disponible en:
`https://tu-sitio.netlify.app`

## 📊 Monitoreo

- **Netlify Analytics:** Estadísticas de uso
- **Build Logs:** Logs de compilación
- **Deploy Status:** Estado de despliegues
