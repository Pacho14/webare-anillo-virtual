# 🚀 Guía de Instalación y Setup

## ⚡ Inicio Rápido

### Para empezar AHORA (sin instalación):

1. **Abre `index.html` directamente en tu navegador**
   - Doble-click en el archivo
   - O arrastra el archivo al navegador
   - ✅ ¡Listo! La app debería funcionar inmediatamente

2. **Permite el acceso a la cámara**
   - Se abrirá un popup pidiendo permiso
   - Haz clic en "Permitir"

3. **Coloca tu mano frente la cámara**
   - El anillo aparecerá en tu dedo anular

---

## 🔧 Requisitos del Sistema

### Navegador
- ✅ **Google Chrome** (Recomendado 90+)
- ✅ **Mozilla Firefox** (88+)
- ✅ **Microsoft Edge** (90+)
- ✅ **Safari** (14.5+ en macOS/iOS)

### Hardware
- 📷 Cámara web integrada o USB
- 🖥️ Procesador dual-core mínimo
- 🎮 Tarjeta gráfica con soporte WebGL

### Software
- 💾 Navegador actualizado
- 🔌 Conexión a internet (para descargar librerías)

---

## 📁 Estructura de Archivos

```
VENEZIA/
├── 📄 index.html          ← ABRE ESTE para aplicación principal
├── 📄 demo.html           ← Página de presentación
├── 📄 app.js              ← Lógica principal (MediaPipe + Three.js)
├── 📄 MODEL_GUIDE.js      ← Guía para crear modelos 3D
├── 📄 SETUP.md            ← Este archivo
└── 📄 README.md           ← Documentación completa
```

---

## 🎮 Ejecutar la Aplicación

### Opción 1: Doble-click (MÁS FÁCIL)
```
1. Ve a la carpeta del proyecto
2. Doble-click en "index.html"
3. Se abre en tu navegador por defecto
```

### Opción 2: Abrir con navegador
```
1. Abre Chrome/Firefox/Edge
2. Presiona Ctrl + O (Windows) o Cmd + O (Mac)
3. Selecciona "index.html"
4. Haz clic en "Abrir"
```

### Opción 3: Arrastra y suelta
```
1. Abre tu navegador
2. Arrastra "index.html" a la ventana
3. ¡Funciona!
```

### Opción 4: Usar servidor local (Recomendado para desarrollo)

Si tienes Node.js instalado:

```powershell
# En la carpeta del proyecto, abre PowerShell y ejecuta:
npx http-server

# Luego abre: http://localhost:8080
```

O con Python:

```powershell
# Python 3
python -m http.server 8000

# Luego abre: http://localhost:8000
```

---

## 🔐 Permisos de Cámara

### Primera vez
- La app pedirá permiso para usar la cámara
- **Haz clic en "Permitir"**
- Algunos navegadores pueden pedir confirmación adicional

### Si no se abre la cámara
1. **Chrome/Edge:**
   - Haz clic en 🔒 al lado de la URL
   - Busca "Cámara"
   - Selecciona "Permitir"
   - Recarga la página (F5)

2. **Firefox:**
   - Haz clic en 🔒 al lado de la URL
   - Busca "Permissions"
   - Activa "Camera"
   - Recarga la página

3. **Safari (macOS):**
   - Sistema → Seguridad y Privacidad → Cámara
   - Habilita Safari
   - Recarga la página

---

## 📦 Cargar un Anillo Personalizado

### Con GLB que ya tienes:
1. Haz clic en **"📤 Cargar Anillo GLB"**
2. Selecciona tu archivo `.glb` o `.gltf`
3. ¡El anillo cargará automáticamente!

### Crear un anillo en Blender:

1. **Descargar Blender** (gratis)
   ```
   https://www.blender.org/download/
   ```

2. **Crear anillo:**
   - Abre Blender
   - Presiona Shift+A → Mesh → Torus
   - Escala según prefieras (Tecla S)
   - Posiciona en origen (Tecla G, luego 0,0,0)
   - Presiona Shift+A → Mesh → UV Sphere (opcional, para piedra)

3. **Exportar como GLB:**
   - File → Export → glTF Binary (.glb)
   - Nombre: `anillo.glb`
   - Haz clic en "Export glTF Binary"

4. **En la app:**
   - Clic en "📤 Cargar Anillo GLB"
   - Selecciona tu `anillo.glb`
   - ¡Listo!

---

## 🔊 Controladores y Debug

### Botones de Control (abajo de pantalla)

| Botón | Función |
|-------|---------|
| 📤 Cargar Anillo GLB | Carga modelo personalizado |
| 🔍 Debug On/Off | Muestra/oculta landmarks de mano |
| 🔄 Reiniciar | Recarga toda la aplicación |

### Panel de Estado (arriba-izquierda)
- **Cámara**: Activa ✓ o Error
- **Mano detectada**: Detectada ✓ o Buscando...
- **Modelo 3D**: Cargado ✓ o No cargado
- **Modelo**: Nombre del archivo cargado

### Panel de Anillo (arriba-derecha)
- Estado actual del anillo (Visible, Sin detectar, etc.)

---

## 🆘 Solución de Problemas

### "Cámara no se abre"
```
✓ Verifica que diste permiso de cámara
✓ Prueba en otro navegador
✓ Reinicia el navegador
✓ Verifica que la cámara funciona en otros sitios
✓ Actualiza drivers de cámara en Windows Update
```

### "No detecta mi mano"
```
✓ Mejora la iluminación (al frente, no sombra)
✓ Mantén el dedo más cerca (30-50 cm)
✓ Fondo limpio detrás de la mano
✓ Mueve la mano lentamente
✓ Activa debug (🔍) para ver qué pasa
```

### "El anillo se ve extraño/pixelado"
```
✓ Es normal al inicio, mejora con detección continua
✓ Mueve la mano lentamente
✓ Mejora iluminación
✓ Reduce movimientos bruscos
```

### "No puedo cargar mi GLB"
```
✓ Verifica que es archivo GLB válido
✓ Intenta re-exportar desde Blender
✓ Abre consola (F12) para ver errores
✓ Verifica tamaño archivo (máximo 50MB recomendado)
```

### "Aplicación lenta / bajo FPS"
```
✓ Reduce complejidad del modelo GLB
✓ Cierra otras pestañas/aplicaciones
✓ Verifica GPU activada en navegador
✓ Actualiza drivers gráficos
✓ Usa modelo por defecto para probar
```

---

## ⚙️ Configuración Avanzada

### Ajustar sensibilidad de detección

En `app.js`, busca esta sección (línea ~95):

```javascript
hands.setOptions({
    maxNumHands: 2,              // Máximo de manos
    modelComplexity: 1,          // 0 = rápido, 1 = preciso
    minDetectionConfidence: 0.5, // Aumenta para más precisión
    minTrackingConfidence: 0.5   // Aumenta para menos jitter
});
```

- **Aumentar `minDetectionConfidence`** → Menos falsos positivos
- **Aumentar `minTrackingConfidence`** → Movimiento más suave pero lento
- **Cambiar `modelComplexity: 0`** → Más rápido pero menos preciso

### Ajustar escala del anillo

En `app.js`, busca `updateRingPose()` (línea ~250):

```javascript
// Cambiar estos valores para escala diferente:
const x = (ringFingerMid.x - 0.5) * 3;  // *3 = escala X
const y = -(ringFingerMid.y - 0.5) * 3; // *3 = escala Y
const z = depth;                         // profundidad
```

- **Aumentar `* 3`** → Anillo se mueve más
- **Disminuir `* 3`** → Anillo se mueve menos

---

## 🌐 Usar desde otro dispositivo

### En tu red local (otro PC/móvil en WiFi):

1. **En Windows, obtén tu IP:**
```powershell
ipconfig
# Busca "IPv4 Address" (algo como 192.168.x.x)
```

2. **Inicia servidor local:**
```powershell
npx http-server
# Ve al terminal, busca algo como:
# http://192.168.1.100:8080
```

3. **En otro dispositivo:**
   - Conéctate a la misma WiFi
   - Abre navegador
   - Escribe: `http://192.168.1.100:8080`
   - ¡Funciona!

---

## 💾 Crear Ejecutable (Electron)

Si quieres un ejecutable `.exe` independiente:

1. **Instala Electron Packager:**
```powershell
npm install -g electron-packager
```

2. **Crea carpeta con electron:**
```powershell
# Requiere configuración avanzada - ver doc Electron
```

(Más complejo, considera solo si lo necesitas)

---

## 📊 Monitorear Rendimiento

Abre la consola (F12) y busca:
- **FPS**: Frame rate (idealmente 60 FPS)
- **Landmarks**: Puntos detectados de la mano
- **Modelo**: Estado de carga del GLB

Tecla **🔍 Debug On/Off** también muestra info visual:
- Puntos rojos: Landmarks del dedo anular
- Puntos verdes: Otros landmarks
- Líneas azules: Conexiones entre puntos

---

## ✅ Checklist de Verificación

Antes de empezar, asegúrate:

- [ ] Navegador Chrome/Firefox/Edge actualizado
- [ ] Cámara web funcional
- [ ] Conexión a internet activa
- [ ] Permisos de cámara permitidos
- [ ] Archivo `index.html` accesible
- [ ] Buena iluminación de prueba

---

## 🎓 Próximos Pasos

1. **Prueba el anillo por defecto** ← Empieza aquí
2. **Familiarízate con controles** ← 2-3 minutos
3. **Crea un anillo en Blender** ← 15-30 minutos
4. **Experimenta mejoras** ← Ajusta parámetros
5. **Comparte experiencia** ← ¡Muestra a otros!

---

## 🆘 Soporte y Recursos

### Documentación
- 📖 **README.md** - Guía completa
- 🎨 **MODEL_GUIDE.js** - Crear modelos
- 💻 **app.js** - Código fuente comentado

### Librerías externas
- 🤖 [MediaPipe Hands](https://google.github.io/mediapipe/solutions/hands.html)
- 🎮 [Three.js](https://threejs.org/docs/)
- 🎯 [WebGL Spec](https://www.khronos.org/webgl/)

### Comunidades
- Stack Overflow: `MediaPipe` + `Three.js`
- GitHub: Issues en repositorios de librerías
- Reddit: r/webgl, r/threejs

---

## 📝 Notas Finales

- **Primera ejecución**: Tarda unos segundos en cargar MediaPipe
- **Privacidad**: Todo se procesa localmente, sin envío de datos
- **Performance**: Funciona mejor en Chrome, bien en Firefox
- **Móviles**: Funciona en Android Chrome, iOS Safari (14.5+)

¡Disfruta tu experiencia WebAR! 🎉

---

**Última actualización**: Febrero 2026
