#!/bin/bash

# 🚀 Script de Despliegue para Netlify
# Presentación: Inyección de Dependencias en Angular

echo "🎯 Iniciando proceso de despliegue..."

# Verificar que estamos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo "❌ Error: No se encontró package.json. Ejecuta este script desde la raíz del proyecto."
    exit 1
fi

# Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# Ejecutar tests (opcional)
echo "🧪 Ejecutando tests..."
npm test -- --watch=false --browsers=ChromeHeadless || echo "⚠️ Tests fallaron, continuando con el build..."

# Build de producción
echo "🔨 Construyendo aplicación..."
npm run build

# Verificar que el build fue exitoso
if [ ! -d "dist/Precentacion-InyeccionEnAngular" ]; then
    echo "❌ Error: El build falló. No se encontró el directorio de salida."
    exit 1
fi

echo "✅ Build completado exitosamente!"
echo "📁 Directorio de salida: dist/Precentacion-InyeccionEnAngular"
echo ""
echo "🌐 Para desplegar en Netlify:"
echo "1. Sube la carpeta 'dist/Precentacion-InyeccionEnAngular' a Netlify"
echo "2. O conecta tu repositorio Git en netlify.com"
echo ""
echo "📋 Archivos de configuración creados:"
echo "   - netlify.toml (configuración de Netlify)"
echo "   - _redirects (redirecciones para SPA)"
echo "   - DEPLOY.md (guía de despliegue)"
echo ""
echo "🎉 ¡Listo para desplegar!"
