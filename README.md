# WebAR Anillo Virtual - MediaPipe Hands + Three.js

Una experiencia WebAR completa que detecta tu mano usando MediaPipe Hands y posiciona un anillo 3D en tu dedo anular en tiempo real.

## 🚀 Características

✅ **Detección de mano en tiempo real** - MediaPipe Hands con soporte multi-mano
✅ **Seguimiento de dedo anular** - Posicionamiento preciso en 3D
✅ **Rotación automática** - El anillo se alinea según la orientación del dedo
✅ **Modelo 3D personalizado** - Carga tu propio anillo GLB/GLTF
✅ **Anillo por defecto** - Anillo generado proceduralmente como fallback
✅ **Interfaz intuitiva** - Controles sencillos y panel de estado
✅ **Modo debug** - Visualiza los landmarks de la mano
✅ **Renderizado WebGL** - Three.js con iluminación PBR

## 📋 Requisitos

- Navegador moderno con soporte WebGL (Chrome, Firefox, Edge, Safari)
- Conexión a internet (para CDN de librerías)
- Cámara web funcionando
- Permisos de micrófono y cámara activados

## 🎮 Cómo usar

### 1. Abrir la aplicación
```
Simplemente abre `index.html` en tu navegador
```

### 2. Permitir acceso a cámara
- La app pedirá permiso para acceder a tu cámara
- Acepta el permiso para que funcione

### 3. Cargar un anillo personalizado
- Haz clic en **"📤 Cargar Anillo GLB"**
- Selecciona un archivo `.glb` o `.gltf` con tu modelo de anillo
- El modelo se cargará automáticamente y se escalará para ajustarse

### 4. Posiciona tu mano
- Coloca tu mano frente a la cámara
- El anillo aparecerá en tu dedo anular
- Mueve tu mano naturalmente - el anillo la seguirá

### 5. Modos adicionales
- **🔍 Debug On/Off** - Visualiza los landmarks detectados
- **🔄 Reiniciar** - Recarga toda la aplicación

## 🎨 Personalizar tu anillo

### Crear un modelo en Blender
1. Abre Blender y crea un anillo
2. Posiciona el anillo en el origen (0, 0, 0)
3. Escala según prefieras (el código lo redimensionará automáticamente)
4. Exporta como **GLB** (File → Export → glTF Binary)

### Parámetros de optimización
En el archivo `app.js`, puedes ajustar:

```javascript
// Configuración de detección de mano (línea ~95)
hands.setOptions({
    maxNumHands: 2,              // Máximo de manos a detectar
    modelComplexity: 1,          // 0 = ligero, 1 = completo
    minDetectionConfidence: 0.5, // Umbral de confianza (0-1)
    minTrackingConfidence: 0.5   // Umbral de seguimiento (0-1)
});

// Configuración de Three.js (línea ~55)
const threeConfig = {
    fov: 75,          // Campo de visión de la cámara
    near: 0.1,        // Plano cercano
    far: 1000,        // Plano lejano
    position: { x: 0, y: 0, z: 2 }  // Posición de cámara
};
```

## 🔧 Estructura del código

### `index.html`
- Interfaz HTML5
- Estilos CSS modernos
- Carga de librerías externas

### `app.js`
Modelos y funciones principales:

| Función | Descripción |
|---------|-------------|
| `initApp()` | Inicialización principal |
| `initThreeJS()` | Configuración de Three.js |
| `initMediaPipe()` | Setup de detección de manos |
| `initCamera()` | Acceso a cámara web |
| `onHandsResults()` | Callback de detección |
| `createDefaultRing()` | Crea anillo procedural |
| `loadGLBModel()` | Carga modelo GLB personalizado |
| `updateRingPose()` | Sincroniza posición y rotación |
| `animationLoop()` | Loop de renderizado |

## 📍 Cómo funciona la sincronización

### Landmarks del dedo anular
MediaPipe detecta 21 puntos en la mano:
- **Punto 13**: Base del dedo anular
- **Punto 14**: Medio del dedo anular
- **Punto 15**: Punta del dedo anular

El código utiliza el punto 14 (medio) para posicionar el anillo y calcula la rotación usando la dirección entre base y punta.

### Transformación de coordenadas
```
Pantalla (0-1, normalized) → Coordenadas 3D (-1.5 a 1.5)
```

La profundidad (z) se estima basándose en el valor Z de MediaPipe (proporción corporal).

## 🐛 Troubleshooting

### "Cámara no detectada"
- Verifica que permitiste acceso a la cámara
- Reinicia con el botón 🔄
- Intenta en Chrome si estás en otro navegador

### El anillo desaparece
- Asegúrate que tu mano está en el rango de la cámara
- Levanta tu mano más hacia la cámara
- Activa modo debug para ver si se detecta

### Anillo se mueve erraticamente
- Aumenta la confianza de detección (minDetectionConfidence: 0.7)
- Mejora iluminación del área
- Contrata movimientos más suaves

### El GLB no carga
- Verifica que es formato GLB válido
- Prueba exportar nuevamente desde Blender
- Revisa la consola (F12) para errores

## 🎬 Ejemplos de uso

### Prueba inicial rápida
1. Abre `index.html`
2. Sigue las instrucciones en pantalla
3. Vers el anillo por defecto en tu dedo

### Con modelo personalizado
1. Prepara un anillo en Blender
2. Exporta como GLB
3. Haz clic en "Cargar Anillo GLB"
4. ¡Disfruta tu anillo virtual!

## 📱 Compatibilidad

| Navegador | Soporte | Notas |
|-----------|---------|-------|
| Chrome | ✅ Completo | Recomendado |
| Firefox | ✅ Completo | Funciona bien |
| Edge | ✅ Completo | Basado en Chromium |
| Safari | ⚠️ Parcial | Requiere iOS 14.5+ |

## 🔐 Privacidad

- La cámara solo se procesa localmente
- NO se envían imágenes a servidores
- MediaPipe funciona en el navegador
- Tus datos permanecen privados

## 💡 Consejos para mejor rendimiento

1. **Iluminación**: Buena iluminación frontal
2. **Distancia**: 30-50 cm de la cámara
3. **Contraste**: Contraste entre mano y fondo
4. **GPU**: Navegador con aceleración hardware
5. **FPS**: Mira la consola para monitorear rendimiento

## 🎓 Recursos

- [MediaPipe Hands Docs](https://google.github.io/mediapipe/solutions/hands.html)
- [Three.js Documentation](https://threejs.org/docs/)
- [GLB/GLTF Format](https://www.khronos.org/gltf/)
- [WebGL Best Practices](https://www.khronos.org/webgl/)

## 📄 Licencia

Este proyecto utiliza:
- **MediaPipe** - Apache 2.0
- **Three.js** - MIT
- **Código personalizado** - Libre para uso

## 🤝 Contribuciones

¿Mejoras sugeridas? Puedes:
- Ajustar parámetros en `app.js`
- Optimizar modelos 3D
- Mejorar UI/UX
- Añadir características nuevas

## 🆘 Soporte

Si encuentras problemas:
1. Abre la consola (F12) y revisa errores
2. Activa modo debug con 🔍
3. Verifica la webcam funciona en otros sitios
4. Reinicia con 🔄

---

**¡Disfruta tu experiencia WebAR! 🚀**

Creado con ❤️ para WebAR immersivo
