
# 📦 ESTRUCTURA DEL PROYECTO - WebAR Anillo Virtual

## Vista General de Archivos

```
VENEZIA/
│
├── 🎮 PARA EJECUTAR (abre en navegador)
│   ├── LEEME_PRIMERO.txt ......... Instrucciones principales
│   ├── START.html ............... Pantalla bienvenida [RECOMENDADO]
│   ├── index.html ............... Aplicación principal
│   └── demo.html ................ Galería de ejemplos
│
├── 📖 DOCUMENTACIÓN
│   ├── INICIO.txt ............... Bienvenida y resumen
│   ├── INDEX.md ................. Guía rápida de orientación
│   ├── README.md ................ Manual completo y referencia
│   └── SETUP.md ................. Instalación + troubleshooting
│
├── 💻 CÓDIGO FUENTE
│   ├── app.js ................... Lógica principal (MediaPipe + Three.js)
│   ├── CUSTOMIZATION_EXAMPLES.js  Ejemplos de código para modificar
│   ├── MODEL_GUIDE.js ........... Guía de creación de modelos 3D
│   └── validate.js ............. Script de validación
│
├── ⚙️ CONFIGURACIÓN
│   └── package.json ............ Metadatos y dependencias
│
└── 📦 MODELOS 3D (opcional)
    └── *.glb ................... Archivos de anillos personalizados

```

---

## Flujo de Ejecución

### 1. El usuario abre START.html
```
START.html (Landing page)
    ↓
[Clic: "Iniciar Experiencia"]
    ↓
index.html (Aplicación principal)
    ↓
Se carga app.js
    ↓
Se inicializa:
  • Three.js (escena 3D)
  • MediaPipe (detección)
  • Canvas (renderizado)
  • Acceso a cámara
    ↓
Loop de animación (60 FPS)
    ↓
Renderiza anillo sincronizado
```

---

## Contenido de Cada Archivo

### 🎮 START.html (Pantalla de bienvenida)
- Simple, atractiva, con instrucciones
- Verifica navegador compatible
- Botones para ir a app o documentación
- ~100 líneas

### 🎮 index.html (Aplicación principal)
**Responsabilidades:**
- HTML5 structure
- Canvas para video (2D)
- Canvas para Three.js (3D)
- Panel de control (botones)
- Panel de estado (información)
- Carga de librerías CDN

**Contiene:**
- Elementos DOM
- Estilos CSS modernos
- Carga de scripts externos
- ~300 líneas

**Librerías que carga:**
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/...">
<script src="https://cdn.jsdelivr.net/npm/@mediapipe/...">
<script src="app.js">
```

### 💻 app.js (Motor de la aplicación)
**Responsabilidades principales:**
1. **MediaPipe Integration**
   - Inicializar Hands model
   - Procesamiento de frames
   - Detección de landmarks

2. **Three.js Setup**
   - Crear escena, cámara, renderer
   - Iluminación 3D
   - Cargar modelos GLB

3. **Sincronización**
   - Mapeo: landmarks → coordenadas 3D
   - Posicionamiento del anillo
   - Rotación automática

4. **Control de UI**
   - Gestionar eventos (botones)
   - Cargar archivos GLB
   - Modo debug

**Funciones principales:**
```javascript
initApp()              // Inicio
initThreeJS()          // Gráficos 3D
initMediaPipe()        // Detección
initCamera()           // Acceso cámara
onHandsResults()       // Procesar detección
updateRingPose()       // Sincronizar anillo
createDefaultRing()    // Anillo por defecto
loadGLBModel()        // Cargar modelo personalizado
animationLoop()        // Renderizado continuo
```

**Tamaño:** 450+ líneas

### 📖 README.md (Documentación principal)
- Características y funcionalidades
- Guía de uso paso a paso
- Explicación de tecnologías
- Configuración avanzada
- Troubleshooting
- Recursos externos

**Secciones:**
1. Características
2. Requisitos
3. Cómo usar
4. Personalizar
5. Estructura código
6. Troubleshooting
7. Recursos

### 📖 SETUP.md (Instalación y resolución)
- Inicio rápido (sin instalación)
- Requisitos del sistema
- Instrucciones de ejecución
- Solución de problemas comunes
- Configuración avanzada
- Tips de rendimiento

**Incluye:**
- Pasos por navegador
- Cómo cargar GLB
- Cómo crear en Blender
- Troubleshooting table

### 💡 MODEL_GUIDE.js (Crear modelos 3D)
**Cubre:**
- Métodos de creación (Blender, online tools)
- Ejemplos de código Three.js
- Geometrías (Torus, Sphere, Cylinder, etc.)
- Exportación desde Blender (paso a paso)
- Medidas estándar de anillos reales
- Best practices

**Incluye ejemplos:**
- Anillo de oro con diamante
- Anillo de plata moderna
- Anillo con rubí
- Anillo minimalista
- Etc.

### 💡 CUSTOMIZATION_EXAMPLES.js (Ejemplos de código)
**15 ejemplos listos para copiar/pegar:**
1. Cambiar colores del anillo
2. Cambiar materiales (matte, espejo, cristal)
3. Cambiar geometría (Box, Sphere, etc.)
4. Añadir animaciones
5. Cambiar iluminación
6. Ajustar sensibilidad detección
7. Cambiar escala de seguimiento
8. Detectar otros dedos
9. Guardar screenshot
10. Registrar datos
11. Cambiar campo de visión
12. Dark mode/Light mode
13. Sonidos y efectos
14. Cuadrícula de referencia
15. Grabar video

**Para usar:**
- Abre app.js en editor
- Busca la función a modificar
- Copia código del ejemplo
- Reemplaza en app.js
- Guarda y recarga navegador

### 📦 demo.html (Galería de ejemplos)
- Landing page completa
- Presentación de características
- Galería de anillos (3 ejemplos)
- Requisitos técnicos
- CTA buttons
- Tips para mejor rendimiento
- ~350 líneas

### ⚙️ package.json (Configuración Node)
```json
{
  "name": "webare-anillo-virtual",
  "version": "1.0.0",
  "scripts": {
    "start": "http-server -p 8000",
    "serve": "http-server -c-1 -o index.html",
    "dev": "http-server -g -o index.html"
  }
}
```

**Uso (si tienes Node.js):**
```bash
npm install
npm start
# Abre http://localhost:8000
```

### ✔️ validate.js (Script de validación)
- Verifica que todos archivos existen
- Valida contenido de archivos
- Verifica sintaxis JavaScript
- Comprueba metadatos
- Genera reporte

**Uso:**
```bash
node validate.js
```

---

## Flujo de Datos en Tiempo Real

```
┌─────────┐
│ CÁMARA  │
└────┬────┘
     │
     ↓
┌──────────────────┐
│ VIDEO ELEMENT    │ ← index.html <video>
└────┬─────────────┘
     │
     ↓
┌──────────────────┐
│ MEDIAPIPE HANDS  │ ← app.js initMediaPipe()
│ Procesa frames   │
└────┬─────────────┘
     │
     ↓
┌──────────────────┐
│ LANDMARKS        │ ← 21 puntos de mano
│ (x, y, z)        │
└────┬─────────────┘
     │
     ↓
┌──────────────────────────┐
│ updateRingPose()         │ ← Se ejecuta cada frame
│ Transforma a coords 3D   │
└────┬─────────────────────┘
     │
     ↓
┌──────────────────┐
│ RING MODEL       │ ← Three.js Mesh
│ position.x/y/z   │
│ quaternion       │
└────┬─────────────┘
     │
     ↓
┌──────────────────┐
│ THREE.JS RENDER  │ ← Renderizado WebGL
│ Dibuja escena    │
└────┬─────────────┘
     │
     ↓
┌──────────────────┐
│ CANVAS 3D        │ ← index.html <canvas>
│ (pantalla)       │
└──────────────────┘
```

---

## Ciclo de Vida de la Aplicación

### 1. CARGAR (cuando abres index.html)
```javascript
window.addEventListener('load', initApp)
→ initThreeJS()      // Crear escena 3D
→ initMediaPipe()    // Cargar modelo IA
→ initCamera()       // Acceso a webcam
→ createDefaultRing() // Anillo por defecto
→ setupFileInput()    // Para cargar GLB
→ Ocultar loading
```

### 2. LOOP DE ANIMACIÓN (continuo, 60 FPS)
```javascript
requestAnimationFrame(animationLoop)
→ SI hay datos de cámara:
  → hands.send({ image: video })
→ SI hay detección:
  → updateRingPose()  // Sincronizar
→ renderer.render()   // Dibujar
→ Actualizar UI
```

### 3. INTERACCIÓN DEL USUARIO
```
[Usuario hace clic en botón]
→ setupFileInput()
→ loadGLBModel(file)
→ Actualizar scene
→ Continuar loop
```

### 4. TERMINAR (si usuario recarga/cierra)
```
[F5 o cerrar pestaña]
→ Detener loop
→ Liberar recursos
→ Si cierra: apagar cámara
```

---

## Dependencias Externas (CDN)

| Librería | Función | Tamaño |
|----------|---------|--------|
| Three.js r128 | Renderizado 3D | ~600 KB |
| MediaPipe Hands | Detección IA | ~4 MB |
| Drawing Utils | Visualización | ~50 KB |
| Camera Utils | Acceso cámara | ~20 KB |

**Total:** ~4.7 MB (se descarga una sola vez)

---

## Arbol de Directorios Final

```
VENEZIA/
├── Archivos.html (4 total)
│   ├── LEEME_PRIMERO.txt
│   ├── START.html
│   ├── index.html
│   └── demo.html
│   
├── Documentación.md (4 total)
│   ├── INICIO.txt
│   ├── INDEX.md
│   ├── README.md
│   └── SETUP.md
│   
├── Código.js (4 total)
│   ├── app.js
│   ├── CUSTOMIZATION_EXAMPLES.js
│   ├── MODEL_GUIDE.js
│   └── validate.js
│   
├── Configuración (1)
│   └── package.json
│   
└── Modelos (opcional)
    └── *.glb

TOTAL: 14 archivos principales + ejemplos .glb
```

---

## Cómo Navegar los Archivos

### Si quiero... | Abre archivo | Sección
---|---|---
Empezar rápido | START.html | Botón "Iniciar"
Ver documentación | README.md | Completo
Resolver problema | SETUP.md | "Troubleshooting"
Crear anillo personalizado | MODEL_GUIDE.js | "Método 1: Blender"
Modificar código | CUSTOMIZATION_EXAMPLES.js | Ejemplos
Entender estructura | INDEX.md | Toda la guía
Ver código fuente | app.js | Comentarios
Validar proyecto | validate.js | Ejecutar con node

---

## Próximos Pasos Recomendados

1. **Abre LEEME_PRIMERO.txt** (orientación)
2. **Abre START.html** (prueba app)
3. **Lee INDEX.md** (5 min para orientarse)
4. **Lee README.md** (guía completa)
5. **Experimenta con CUSTOMIZATION_EXAMPLES.js**
6. **Crea anillo con MODEL_GUIDE.js**

---

**Archivo creado:** Febrero 2026
**Proyecto:** WebAR Anillo Virtual v1.0
**Tecnologías:** MediaPipe + Three.js + WebGL
