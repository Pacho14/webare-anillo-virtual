// ============================================
// EJEMPLOS DE PERSONALIZACIÓN
// ============================================

/**
 * Este archivo contiene ejemplos que puedes copiar y pegar
 * dentro de app.js para personalizar tu experiencia WebAR
 */

// ============================================
// 1. CAMBIAR COLORES DEL ANILLO POR DEFECTO
// ============================================

/**
 * Busca la función createDefaultRing() en app.js y 
 * modifica los colores:
 */

// Cambiar color del toro (anillo):
const torusMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xff00ff,        // Cambia a: MAGENTA
    metalness: 0.9,
    roughness: 0.1,
    envMapIntensity: 1.0
});

// Ejemplo de colores populares:
// 0xffd700  = Oro
// 0xc0c0c0  = Plata
// 0xff0000  = Rojo
// 0x00ff00  = Verde
// 0x0000ff  = Azul
// 0xffa500  = Naranja
// 0xffc0cb  = Rosa
// 0xff1493  = Rosa intenso


// ============================================
// 2. CAMBIAR MATERIALES DEL ANILLO
// ============================================

/**
 * Para un acabado mate (no brilloso):
 */
const mateMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xff6600,
    metalness: 0.0,         // No metal
    roughness: 1.0          // Muy áspero
});

/**
 * Para un acabado espejo (muy brillante):
 */
const mirrorMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 1.0,         // Totalmente metal
    roughness: 0.0          // Perfectamente liso
});

/**
 * Para un acabado translúcido (cristal):
 */
const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xaabbff,
    metalness: 0.0,
    roughness: 0.1,
    transparent: true,
    opacity: 0.6,           // 60% opaco
    envMapIntensity: 1.5
});


// ============================================
// 3. CAMBIAR LA GEOMETRÍA DEL ANILLO
// ============================================

/**
 * Cambiar de Torus a Cilindro:
 */
function createCylinderRing() {
    const cylinderGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.1, 64);
    const material = new THREE.MeshPhysicalMaterial({
        color: 0xffd700,
        metalness: 0.9,
        roughness: 0.1
    });
    const cylinder = new THREE.Mesh(cylinderGeometry, material);
    scene.add(cylinder);
    return cylinder;
}

/**
 * Cambiar a Box (cuadrado):
 */
function createBoxRing() {
    const boxGeometry = new THREE.BoxGeometry(0.8, 0.1, 0.8);
    const material = new THREE.MeshPhysicalMaterial({
        color: 0xffd700,
        metalness: 0.9,
        roughness: 0.1
    });
    const box = new THREE.Mesh(boxGeometry, material);
    scene.add(box);
    return box;
}

/**
 * Cambiar a Esfera:
 */
function createSphereRing() {
    const sphereGeometry = new THREE.SphereGeometry(0.4, 64, 64);
    const material = new THREE.MeshPhysicalMaterial({
        color: 0xffd700,
        metalness: 0.9,
        roughness: 0.1
    });
    const sphere = new THREE.Mesh(sphereGeometry, material);
    scene.add(sphere);
    return sphere;
}


// ============================================
// 4. AÑADIR ANIMACIONES AL ANILLO
// ============================================

/**
 * Hacer que el anillo rote sobre sí mismo:
 * (Añade esto dentro de animationLoop())
 */
function addRotationAnimation() {
    if (ringModel && modelLoaded) {
        ringModel.rotation.z += 0.02;  // Rota cada frame
    }
}

/**
 * Hacer que el anillo latido/pulse:
 * (Añade esto dentro de animationLoop())
 */
function addPulseAnimation() {
    if (ringModel && modelLoaded) {
        const scale = 1 + Math.sin(Date.now() * 0.005) * 0.1;
        ringModel.scale.set(scale, scale, scale);
    }
}

/**
 * Efecto de flotación suave:
 * (Añade esto dentro de animationLoop())
 */
function addFloatAnimation() {
    if (ringModel && modelLoaded) {
        ringModel.position.y += Math.sin(Date.now() * 0.002) * 0.001;
    }
}


// ============================================
// 5. CAMBIAR ILUMINACIÓN
// ============================================

/**
 * Iluminación más dramática (lado):
 * Busca initThreeJS() y reemplaza lights:
 */
function setupDramaticLighting() {
    // Luz principal más fuerte
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(10, 5, 5);
    scene.add(directionalLight);

    // Luz de relleno más débil
    const fillLight = new THREE.DirectionalLight(0x0088ff, 0.3);
    fillLight.position.set(-10, -5, 5);
    scene.add(fillLight);

    // Luz de fondo
    const backLight = new THREE.DirectionalLight(0x00ff88, 0.2);
    backLight.position.set(0, 0, -10);
    scene.add(backLight);
}

/**
 * Iluminación suave (ambiente):
 */
function setupSoftLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);
}


// ============================================
// 6. CAMBIAR SENSIBILIDAD DE DETECCIÓN
// ============================================

/**
 * Más sensible (detecta incluso si hay dudas):
 * Busca hands.setOptions() en initMediaPipe():
 */
hands.setOptions({
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.3,  // Muy sensible (0 = máximo)
    minTrackingConfidence: 0.3
});

/**
 * Menos sensible (solo detecta si está seguro):
 */
hands.setOptions({
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.9,  // Muy exigente
    minTrackingConfidence: 0.9
});


// ============================================
// 7. CAMBIAR ESCALA DE SEGUIMIENTO
// ============================================

/**
 * En updateRingPose(), modifica estos valores
 * para cambiar cuánto se mueve el anillo:
 */

// Original:
// const x = (ringFingerMid.x - 0.5) * 3;
// const y = -(ringFingerMid.y - 0.5) * 3;

// Versión más sensible:
const x = (ringFingerMid.x - 0.5) * 5;    // Movimiento más amplio
const y = -(ringFingerMid.y - 0.5) * 5;

// Versión menos sensible:
const x2 = (ringFingerMid.x - 0.5) * 1.5;  // Movimiento reducido
const y2 = -(ringFingerMid.y - 0.5) * 1.5;


// ============================================
// 8. DETECTAR OTROS DEDOS
// ============================================

/**
 * Para usar otro dedo en lugar del anular:
 * En updateRingPose(), cambia estos índices:
 */

// Dedo anular (actual):
// const ringFingerBase = landmarks[13];
// const ringFingerMid = landmarks[14];
// const ringFingerTip = landmarks[15];

// Cambiar a ÍNDICE:
const indexFingerBase = landmarks[5];
const indexFingerMid = landmarks[6];
const indexFingerTip = landmarks[8];

// O a PULGAR:
const thumbBase = landmarks[0];
const thumbMid = landmarks[1];
const thumbTip = landmarks[4];

// O a MEÑIQUE:
const pinkyBase = landmarks[17];
const pinkyMid = landmarks[18];
const pinkyTip = landmarks[20];


// ============================================
// 9. GUARDAR SCREENSHOT
// ============================================

/**
 * Añade este botón en index.html para guardar screenshot
 */
function captureScreenshot() {
    renderer.render(scene, camera);
    const dataUrl = renderer.domElement.toDataURL('image/png');
    
    // Crea link de descarga
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `anillo-${Date.now()}.png`;
    link.click();
    
    console.log('📸 Screenshot guardado');
}

// En HTML (dentro de <div class="controls">):
// <button onclick="captureScreenshot()">📸 Capturar</button>


// ============================================
// 10. REGISTRO DE DATOS
// ============================================

/**
 * Registrar posición del dedo en tiempo real:
 * Útil para análisis o depuración
 */
function logHandData() {
    if (detectionData.landmarks && detectionData.landmarks.length > 0) {
        const landmarks = detectionData.landmarks[0];
        const ringFingerMid = landmarks[14];
        
        console.log({
            timestamp: Date.now(),
            x: ringFingerMid.x,
            y: ringFingerMid.y,
            z: ringFingerMid.z,
            confidence: ringFingerMid.z  // Aproximado
        });
    }
}

// Llamar en animationLoop() si quieres registrar continuamente:
// if (isDebugMode) logHandData();


// ============================================
// 11. CAMBIAR CAMPO DE VISIÓN DE CÁMARA
// ============================================

/**
 * En initThreeJS(), modifica:
 */
camera = new THREE.PerspectiveCamera(
    120,  // FOV más alto = vista más amplia
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// Valores típicos:
// 45 = zoom cercano
// 75 = normal (actual)
// 120 = ojo de pez


// ============================================
// 12. CREAR VERSIÓN DARK MODE
// ============================================

/**
 * Cambiar el fondo para modo oscuro:
 */
// En initThreeJS(), localiza:
// scene.background = null;  // Ahora es transparente

// Cambiar a:
scene.background = new THREE.Color(0x000000);  // Negro
// O degradado:
const canvas = renderer.domElement;
const gradient = new THREE.CanvasTexture(createGradient());
scene.background = gradient;

function createGradient() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, '#0a0e27');
    grad.addColorStop(1, '#16213e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    
    return canvas;
}


// ============================================
// 13. SONIDOS Y EFECTOS
// ============================================

/**
 * Reproducir sonido cuando se detecta la mano:
 */
function playDetectionSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;  // Hz
    oscillator.type = 'sine';
    
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// En onHandsResults(), añade:
// if (detectionData.handDetected && !wasDetectedBefore) {
//     playDetectionSound();
// }


// ============================================
// 14. MOSTRAR CUADRÍCULA DE REFERENCIA
// ============================================

/**
 * Añadir una cuadrícula visual para debugging:
 */
function addGridHelper() {
    const gridHelper = new THREE.GridHelper(10, 10);
    scene.add(gridHelper);
    return gridHelper;
}

// En initThreeJS(), añade:
// addGridHelper();


// ============================================
// 15. EXPORTAR VIDEO DE SESIÓN
// ============================================

/**
 * Grabar la sesión con MediaRecorder:
 * (Más avanzado, requiere setup adicional)
 */
function startRecording() {
    const canvas = renderer.domElement;
    const stream = canvas.captureStream(30);  // 30 FPS
    const mediaRecorder = new MediaRecorder(stream);
    const chunks = [];
    
    mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
    mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'video_ar.webm';
        a.click();
    };
    
    mediaRecorder.start();
    return mediaRecorder;
}


// ============================================
// CÓMO USAR ESTOS EJEMPLOS
// ============================================

/**
 * 1. Abre app.js en un editor de texto
 * 2. Encuentra la función que quieres modificar
 * 3. Copia el código de ejemplo correspondiente
 * 4. Reemplaza la sección original
 * 5. Guarda el archivo
 * 6. Recarga en el navegador (Ctrl+R)
 * 
 * TIPS:
 * - Haz un respaldo de app.js antes de cambios grandes
 * - Abre consola (F12) para ver errores
 * - Prueba cambios pequeños uno a la vez
 * - Lee comentarios en el código original
 */

console.log('💡 Ejemplos de personalización cargados');
console.log('📖 Ver comentarios en este archivo para uso');
