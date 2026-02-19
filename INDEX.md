# 📍 ÍNDICE DE ARCHIVOS - WebAR Anillo Virtual

## 🚀 INICIO RÁPIDO

```
1️⃣  Abre: index.html en tu navegador
2️⃣  Permite acceso de cámara
3️⃣  ¡Coloca tu dedo frente a la cámara!
```

---

## 📁 ARCHIVOS DEL PROYECTO

### 🎯 Archivos Principales

| Archivo | Qué es | Para qué sirve |
|---------|---------|---------|
| **index.html** | HTML5 principal | 🚀 ABRE ESTO PRIMERO |
| **app.js** | Código JavaScript | Lógica MediaPipe + Three.js |
| **demo.html** | Página de presentación | Ver características y ejemplos |

### 📚 Documentación

| Archivo | Para qué | Cuándo leer |
|---------|----------|---------|
| **README.md** | Guía completa | 📖 Después de abrir index.html |
| **SETUP.md** | Instalación y troubleshooting | 🔧 Si algo no funciona |
| **MODEL_GUIDE.js** | Crear anillos en Blender | 🎨 Para personalizaciones |
| **CUSTOMIZATION_EXAMPLES.js** | Ejemplos de código | 💡 Para modificar la app |
| **INDEX.md** | Este archivo | 📍 Para orientarse |

---

## 🎮 FLUJO DE USO RECOMENDADO

### Fase 1: Probar (2-3 minutos)
```
1. Abre index.html
   ↓
2. Permite cámara
   ↓
3. Coloca tu mano frente
   ↓
4. ¡Ves el anillo!
```

→ **Leer**: README.md sección "Cómo usar"

---

### Fase 2: Entender (5-10 minutos)
```
1. Lee README.md completo
   ↓
2. Abre consola (F12) en navegador
   ↓
3. Presiona 🔍 Debug On/Off
   ↓
4. Observa los landmarks
```

→ **Ver**: Sección "Cómo funciona la sincronización"

---

### Fase 3: Personalizar (30 minutos+)
```
1. Decide qué cambiar:
   - Anillo diferente
   - Detectar otro dedo
   - Cambiar colores/materiales
   
2. Si quieres anillo personalizado:
   → Ver MODEL_GUIDE.js
   → Instalar/abrir Blender
   → Crear anillo .glb
   → Cargar en app
   
3. Si quieres modificar código:
   → Ver CUSTOMIZATION_EXAMPLES.js
   → Editar app.js
   → Probar cambios
```

→ **Referencia**: CUSTOMIZATION_EXAMPLES.js

---

### Fase 4: Solucionar (según sea necesario)
```
1. ¿Problema? → Ver SETUP.md
2. Sección "Troubleshooting"
3. Encuentra tu problema
4. Sigue soluciones
```

→ **Ayuda**: SETUP.md sección "🆘"

---

## 📊 ESTRUCTURA TÉCNICA

```
┌─────────────────────────────────┐
│         index.html              │ ← Frontend HTML/CSS
│  (Interfaz usuario)             │
└────────────┬────────────────────┘
             │
             ├─→ app.js (Lógica principal)
             │   ├─→ MediaPipe Hands (detección)
             │   ├─→ Three.js (3D)
             │   └─→ WebGL (renderizado)
             │
             └─→ Cámara + Eventos
```

---

## 🎨 ARCHIVOS PARA PERSONALIZAR

### Si quieres cambiar...

| Quiero cambiar | Edita archivo | Busca función |
|--------------|--------------|--------------|
| Color/material anillo | `app.js` | `createDefaultRing()` |
| Sensibilidad detección | `app.js` | `hands.setOptions()` |
| Velocidad movimiento | `app.js` | `updateRingPose()` |
| Escala campo visión | `app.js` | `initThreeJS()` |
| Contraseña iluminación | `app.js` | `initThreeJS()` |
| Detectar otro dedo | `app.js` | `updateRingPose()` |
| Código personalizado | `CUSTOMIZATION_EXAMPLES.js` | Elige ejemplo |

---

## 🔍 BÚSQUEDA RÁPIDA EN app.js

Presiona `Ctrl+F` en editor y busca:

| Busca | Qué encontrarás |
|------|---------|
| `initApp()` | Función principal inicio |
| `initThreeJS()` | Setup de gráficos 3D |
| `initMediaPipe()` | Setup de detección manos |
| `initCamera()` | Setup de cámara web |
| `onHandsResults()` | Callback detección |
| `createDefaultRing()` | Crear anillo por defecto |
| `loadGLBModel()` | Cargar modelo personalizado |
| `updateRingPose()` | Sincronizar posición/rotación |
| `animationLoop()` | Loop de renderizado |
| `toggleDebug()` | Modo debug |

---

## 🎯 OBJETIVO DE CADA ARCHIVO

### app.js (450+ líneas)
**Responsabilidades:**
- ✅ Inicializar MediaPipe
- ✅ Gestionar cámara web
- ✅ Renderizar Three.js
- ✅ Sincronizar posición anillo
- ✅ Manejar archivos GLB
- ✅ Sistema de estados

**No edites aquí a menos que:**
- Quieras cambiar lógica central
- Entiendas JavaScript avanzado
- Hayas leído el código completo

---

### index.html (150+ líneas)
**Responsabilidades:**
- ✅ Estructura HTML
- ✅ Estilos CSS
- ✅ Carga de librerías externas
- ✅ Panel de control UI

**Edita aquí si:**
- Quieres cambiar interfaz
- Añadir botones nuevos
- Cambiar estilos/colores

---

### MODEL_GUIDE.js (400+ líneas)
**Responsabilidades:**
- 📖 Guías de creación 3D
- 📖 Ejemplos de código
- 📖 Recursos externos
- 📖 Best practices

**Úsalo para:**
- Crear anillos en Blender
- Entender formatos GLB
- Aprender Three.js 3D

---

## ✨ CARACTERÍSTICAS POR ARCHIVO

```
index.html
├─ UI Responsivo
├─ Panel de estado
├─ Controles
├─ Carga de escenas
└─ Estilos modernos

app.js
├─ MediaPipe Hands
├─ Detección mano
├─ Landmarks mapping
├─ Three.js scene
├─ Renderer WebGL
├─ Iluminación 3D
├─ Carga de GLB
├─ Sincronización pose
├─ Loop animación
└─ Sistema estado

demo.html
├─ Landing page
├─ Ejemplos anillos
├─ Características
├─ Requisitos
├─ Links útiles
└─ CTA buttons

README.md
├─ Guía completa
├─ Características
├─ Uso
├─ Personalización
├─ Troubleshooting
└─ Recursos

SETUP.md
├─ Inicio rápido
├─ Requisitos
├─ Instalación
├─ Ejecución
├─ Config avanzada
└─ Soporte

MODEL_GUIDE.js
├─ Métodos creación
├─ Ejemplos Blender
├─ Pasos exportación
├─ Geometrías 3D
└─ Medidas reales
```

---

## 🚀 COMANDOS ÚTILES

### En navegador (console)
```javascript
// Ver estado actual
console.log(detectionData);

// Activar/desactivar debug
toggleDebug();

// Reiniciar app
resetCamera();

// Ver FPS
console.fps();
```

### Teclas de atajo
```
F12         = Abrir consola
Ctrl+R      = Recargar página
Ctrl+Shift+I = DevTools completo
Ctrl+F      = Buscar en página
```

---

## 🔗 DEPENDENCIAS EXTERNAS

| Librería | Versión | Uso | CDN |
|----------|---------|-----|-----|
| MediaPipe | Latest | Detección | Google CDN |
| Three.js | r128 | 3D/Render | jsDelivr |
| WebGL | Nativa | Gráficos GPU | Navegador |

**Nota:** Todo se carga automáticamente desde CDN, no necesitas instalar nada.

---

## 📈 FLUJO DE DATOS

```
CÁMARA
  ↓
VIDEO (elemento HTML5)
  ↓
MEDIAPIPE (detección landmarks)
  ↓
DETECTIONDATA (objeto global)
  ↓
UPDATERINGPOSE() (sincronización)
  ↓
RINGMODEL (objeto Three.js)
  ↓
RENDERER.RENDER() (dibuja en pantalla)
  ↓
CANVAS 3D (canvas HTML5)
```

---

## 💡 TIPS PARA DESARROLLO

### Debug Efectivo
1. Abre consola (F12)
2. Presiona 🔍 Debug On/Off
3. Observa logs en consola
4. Lee errores rojos

### Editar Código
1. Abre archivo en VS Code / Notepad++
2. Busca función con Ctrl+F
3. Haz cambios
4. Guarda (Ctrl+S)
5. Recarga navegador (Ctrl+R o F5)

### Probar Cambios
1. Cambio pequeño
2. Guarda
3. Recarga inmediatamente
4. Prueba
5. Si rompe, Ctrl+Z (deshacer)

### Respaldos
```
// Antes de cambios grandes:
1. Copia app.js a app.js.backup
2. Haz cambios
3. Si falla, restaura .backup
```

---

## 🎓 RECURSOS DE APRENDIZAJE

### Para entender el código
- 📖 [JavaScript Basico](https://developer.mozilla.org/es/docs/Learn/JavaScript)
- 🎮 [Three.js Docs](https://threejs.org/docs/)
- 🤖 [MediaPipe](https://google.github.io/mediapipe/)

### Para crear modelos 3D
- 🎨 [Blender Tutorial](https://www.blender.org/support/tutorials/)
- 📐 [GLB Format](https://www.khronos.org/gltf/)

---

## ❓ PREGUNTAS FRECUENTES

**P: ¿Dónde abro index.html?**
R: Doble-click en el archivo, o arrastra al navegador.

**P: ¿Por qué no funciona?**
R: Lee SETUP.md sección Troubleshooting.

**P: ¿Puedo usar otro dedo?**
R: Sí, ver CUSTOMIZATION_EXAMPLES.js ejemplo 8.

**P: ¿Cómo hago mi propio anillo?**
R: Ver MODEL_GUIDE.js o README.md.

**P: ¿Funciona en móvil?**
R: Sí, consulta SETUP.md sección Compatibilidad.

---

## 📞 SOPORTE

| Problema | Lee | Más |
|----------|-----|-----|
| No funciona | SETUP.md | Troubleshooting |
| Quiero cambiar | CUSTOMIZATION_EXAMPLES.js | Ejemplos |
| Crear modelo | MODEL_GUIDE.js | Blender steps |
| Entender código | app.js | Comentarios |

---

## 📝 VERSIÓN

**WebAR Anillo Virtual v1.0**
- Febrero 2026
- Basado en MediaPipe + Three JS
- Licencia abierta para modificación

---

## ✅ CHECKLIST INICIAL

- [ ] Abrí index.html
- [ ] Permití cámara
- [ ] Vi anillo en dedo
- [ ] Probé controles (Debug, Cargar GLB, Reiniciar)
- [ ] Leí README.md
- [ ] Entendí estructura
- [ ] Estoy listo para personalizar

---

## 🎉 ¡LISTO PARA EMPEZAR!

**Próximo paso:** Abre `index.html` en tu navegador

```
╔════════════════════════════════════════╗
║  ▶ INICIAR EXPERIENCIA WEBARE         ║
║  💍 Anillo Virtual en tu dedo          ║
║  🚀 MediaPipe + Three.js               ║
└════════════════════════════════════════╝
```

---

**Preguntas?** Consulta el README.md o SETUP.md
**¿Listo?** ¡Haz clic en index.html y disfruta! 🎉
