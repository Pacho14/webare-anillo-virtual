// ============================================
// WebAR Anillo Virtual - MediaPipe + Three.js
// ============================================

// Variables globales
let video, canvasElement, canvasCtx, threeCanvas;
let hands, camera, scene, renderer;
let ringModel = null;
let isDebugMode = false;
let modelLoaded = false;
let detectionData = { handDetected: false, landmarks: null };

// Configuración de Three.js
const threeConfig = {
    fov: 75,
    near: 0.1,
    far: 1000,
    position: { x: 0, y: 0, z: 2 }
};

// Mapeo de dedos en MediaPipe (21 landmarks)
const fingerLandmarks = {
    thumb: [0, 1, 2, 3, 4],
    index: [5, 6, 7, 8],
    middle: [9, 10, 11, 12],
    ring: [13, 14, 15, 16],      // Dedo anular
    pinky: [17, 18, 19, 20]
};

// ============================================
// INICIALIZACIÓN
// ============================================

async function initApp() {
    console.log('🚀 Iniciando aplicación WebAR...');
    
    // Obtener elementos del DOM
    video = document.getElementById('video');
    canvasElement = document.getElementById('canvas');
    canvasCtx = canvasElement.getContext('2d');
    threeCanvas = document.getElementById('threeCanvas');

    // Configurar canvas para dibujo 2D
    canvasElement.width = window.innerWidth;
    canvasElement.height = window.innerHeight;

    // Inicializar Three.js
    initThreeJS();

    // Crear modelo de anillo genérico (fallback)
    createDefaultRing();

    // Inicializar MediaPipe
    await initMediaPipe();

    // Iniciar cámara
    await initCamera();

    // Ocultar loading
    document.getElementById('loading').style.display = 'none';
    updateStatus('cameraStatus', 'Activa ✓', true);

    // Renderizar loop
    animationLoop();
}

// ============================================
// THREE.JS INITIALIZATION
// ============================================

function initThreeJS() {
    console.log('🎮 Inicializando Three.js...');

    // Configurar cámara
    camera = new THREE.PerspectiveCamera(
        threeConfig.fov,
        window.innerWidth / window.innerHeight,
        threeConfig.near,
        threeConfig.far
    );
    camera.position.set(threeConfig.position.x, threeConfig.position.y, threeConfig.position.z);

    // Crear escena
    scene = new THREE.Scene();
    scene.background = null;

    // Crear renderer
    renderer = new THREE.WebGLRenderer({
        canvas: threeCanvas,
        alpha: true,
        antialias: true,
        precision: 'highp'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    // Iluminación
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Luz de relleno
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-5, -5, 5);
    scene.add(fillLight);
}

// ============================================
// MEDIAPIPE INITIALIZATION
// ============================================

async function initMediaPipe() {
    console.log('🤖 Inicializando MediaPipe Hands...');

    hands = new Hands({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        }
    });

    hands.setOptions({
        maxNumHands: 2,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
    });

    hands.onResults(onHandsResults);
}

// ============================================
// CAMERA SETUP
// ============================================

async function initCamera() {
    console.log('📷 Inicializando cámara...');

    const camera_utils = window;
    const cameraConstraints = {
        audio: false,
        video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: 'user'
        }
    };

    try {
        const stream = await navigator.mediaDevices.getUserMedia(cameraConstraints);
        video.srcObject = stream;

        video.onloadedmetadata = () => {
            canvasElement.width = video.videoWidth;
            canvasElement.height = video.videoHeight;
            threeCanvas.width = video.videoWidth;
            threeCanvas.height = video.videoHeight;

            // Enviar a MediaPipe
            hands.send({ image: video });
        };
    } catch (err) {
        console.error('❌ Error de cámara:', err);
        updateStatus('cameraStatus', 'Error de acceso', false);
    }
}

// ============================================
// MEDIAPIPE RESULTS HANDLER
// ============================================

function onHandsResults(results) {
    detectionData.handDetected = results.multiHandLandmarks && results.multiHandLandmarks.length > 0;
    detectionData.landmarks = results.multiHandLandmarks;
    detectionData.handedness = results.multiHandedness;

    // Dibujar video en canvas 2D
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

    if (results.image) {
        canvasCtx.drawImage(results.image, 0, 0);
    }

    // Dibujar landmarks en debug mode
    if (isDebugMode && detectionData.landmarks) {
        drawLandmarks(results);
    }

    canvasCtx.restore();

    // Actualizar estado
    updateStatus('handFound', detectionData.handDetected ? 'Detectada ✓' : 'Buscando...', detectionData.handDetected);
}

// ============================================
// DIBUJAR LANDMARKS (DEBUG)
// ============================================

function drawLandmarks(results) {
    // Dibujar puntos
    for (const landmarks of results.multiHandLandmarks) {
        // Dibujar conexiones de dedos
        const connections = [
            // Pulgar
            [0, 1], [1, 2], [2, 3], [3, 4],
            // Índice
            [5, 6], [6, 7], [7, 8],
            // Medio
            [9, 10], [10, 11], [11, 12],
            // Anular
            [13, 14], [14, 15], [15, 16],
            // Meñique
            [17, 18], [18, 19], [19, 20],
            // Palma
            [0, 5], [5, 9], [9, 13], [13, 17]
        ];

        for (const [start, end] of connections) {
            const startLandmark = landmarks[start];
            const endLandmark = landmarks[end];

            canvasCtx.beginPath();
            canvasCtx.moveTo(
                startLandmark.x * canvasElement.width,
                startLandmark.y * canvasElement.height
            );
            canvasCtx.lineTo(
                endLandmark.x * canvasElement.width,
                endLandmark.y * canvasElement.height
            );
            canvasCtx.strokeStyle = '#667eea';
            canvasCtx.lineWidth = 2;
            canvasCtx.stroke();
        }

        // Dibujar puntos
        for (let i = 0; i < landmarks.length; i++) {
            const landmark = landmarks[i];
            const isRingFinger = fingerLandmarks.ring.includes(i);

            canvasCtx.beginPath();
            canvasCtx.arc(
                landmark.x * canvasElement.width,
                landmark.y * canvasElement.height,
                isRingFinger ? 8 : 4,
                0,
                2 * Math.PI
            );
            canvasCtx.fillStyle = isRingFinger ? '#ff4757' : '#2ed573';
            canvasCtx.fill();
        }
    }
}

// ============================================
// CREAR ANILLO GENÉRICO (FALLBACK)
// ============================================

function createDefaultRing() {
    console.log('💍 Creando anillo por defecto...');

    // Crear grupo para el anillo
    const ringGroup = new THREE.Group();

    // Anillo principal (toro)
    const torusGeometry = new THREE.TorusGeometry(0.4, 0.15, 32, 64);
    const torusMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffd700,
        metalness: 0.9,
        roughness: 0.1,
        envMapIntensity: 1.0
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    ringGroup.add(torus);

    // Piedra de diamante
    const stoneGeometry = new THREE.OctahedronGeometry(0.2, 3);
    const stoneMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0,
        roughness: 0.1,
        transparent: true,
        opacity: 0.9,
        envMapIntensity: 1.5
    });
    const stone = new THREE.Mesh(stoneGeometry, stoneMaterial);
    stone.position.y = 0.4;
    ringGroup.add(stone);

    scene.add(ringGroup);
    ringModel = ringGroup;
    modelLoaded = true;

    updateStatus('modelLoaded', 'Anillo por defecto', true);
    updateStatus('modelName', 'Anillo generado', true);
    updateRingStatus('Anillo por defecto', true);
}

// ============================================
// CARGAR MODELO GLB
// ============================================

function setupFileInput() {
    const fileInput = document.getElementById('fileInput');
    fileInput.addEventListener('change', async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        console.log('📦 Cargando modelo:', file.name);
        updateStatus('modelLoaded', 'Cargando...', false);

        const url = URL.createObjectURL(file);
        await loadGLBModel(url, file.name);
    });
}

async function loadGLBModel(url, filename) {
    // Remover modelo anterior si existe
    if (ringModel && ringModel.parent) {
        scene.remove(ringModel);
    }

    const loader = new THREE.GLTFLoader();

    loader.load(
        url,
        (gltf) => {
            console.log('✓ Modelo cargado exitosamente');

            ringModel = gltf.scene;

            // Escalar modelo si es muy grande
            const box = new THREE.Box3().setFromObject(ringModel);
            const size = box.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 1.0 / maxDim;
            ringModel.scale.multiplyScalar(scale);

            // Centrar modelo
            const center = box.getCenter(new THREE.Vector3());
            ringModel.position.sub(center);

            scene.add(ringModel);
            modelLoaded = true;

            updateStatus('modelLoaded', 'Cargado ✓', true);
            updateStatus('modelName', filename, true);
            updateRingStatus('Modelo personalizado', true);

            console.log('📊 Dimensiones modelo:', { x: size.x, y: size.y, z: size.z });
        },
        (progress) => {
            const percent = Math.round((progress.loaded / progress.total) * 100);
            console.log(`📥 Progreso: ${percent}%`);
        },
        (error) => {
            console.error('❌ Error cargando modelo:', error);
            updateStatus('modelLoaded', 'Error al cargar', false);
            updateRingStatus('Error al cargar', false);
        }
    );
}

// ============================================
// SINCRONIZAR POSICIÓN Y ROTACIÓN
// ============================================

function updateRingPose() {
    if (!ringModel || !detectionData.landmarks || !modelLoaded) return;

    // Usar primera mano detectada
    const landmarks = detectionData.landmarks[0];
    if (!landmarks) return;

    // Obtener landmarks del dedo anular
    const ringFingerBase = landmarks[13];      // Base del dedo
    const ringFingerMid = landmarks[14];       // Medio del dedo
    const ringFingerTip = landmarks[15];       // Punta del dedo

    // Convertir coordenadas normalizadas a coordenadas de pantalla/mundo
    const screenX = ringFingerMid.x * window.innerWidth;
    const screenY = ringFingerMid.y * window.innerHeight;

    // Convertir pantalla a coordenadas 3D (profundidad estimada)
    const depth = 2.5 - ringFingerMid.z * 3;

    // Normalizar a coordenadas de cámara
    const x = (ringFingerMid.x - 0.5) * 3;
    const y = -(ringFingerMid.y - 0.5) * 3;
    const z = depth;

    // Actualizar posición del anillo
    ringModel.position.set(x, y, z);

    // ============== ROTACIÓN ==============
    // Calcular vector del dedo para rotación
    const basePos = new THREE.Vector3(
        (ringFingerBase.x - 0.5) * 3,
        -(ringFingerBase.y - 0.5) * 3,
        2.5 - ringFingerBase.z * 3
    );

    const tipPos = new THREE.Vector3(
        (ringFingerTip.x - 0.5) * 3,
        -(ringFingerTip.y - 0.5) * 3,
        2.5 - ringFingerTip.z * 3
    );

    const fingerDirection = tipPos.clone().sub(basePos).normalize();

    // Calcular rotación para alinearse con el dedo
    const up = new THREE.Vector3(0, 1, 0);
    const cross = up.clone().cross(fingerDirection).normalize();

    if (cross.length() > 0) {
        const angle = Math.acos(Math.max(-1, Math.min(1, up.dot(fingerDirection))));
        ringModel.setRotationFromAxisAngle(cross, angle);

        // Rotación adicional alrededor del eje del dedo para mejor alineamiento
        const midPos = new THREE.Vector3(x, y, z);
        const quaternion = new THREE.Quaternion();
        quaternion.setFromAxisAngle(fingerDirection, Math.atan2(midPos.x - basePos.x, midPos.z - basePos.z));
        ringModel.quaternion.multiplyQuaternions(ringModel.quaternion, quaternion);
    }

    // Debug info
    if (isDebugMode) {
        console.log('📍 Pos anillo:', { x: x.toFixed(2), y: y.toFixed(2), z: z.toFixed(2) });
    }
}

// ============================================
// ANIMATION LOOP
// ============================================

function animationLoop() {
    requestAnimationFrame(animationLoop);

    if (video && video.readyState === video.HAVE_ENOUGH_DATA) {
        hands.send({ image: video });
    }

    // Actualizar posición del anillo si hay detección
    if (detectionData.handDetected && modelLoaded) {
        updateRingPose();
        updateRingStatus('Visible en mano', true);
    } else {
        if (modelLoaded) {
            updateRingStatus('Sin detectar mano', false);
        }
    }

    // Renderizar Three.js
    renderer.render(scene, camera);
}

// ============================================
// UTILIDADES DE UI
// ============================================

function updateStatus(elementId, text, isActive) {
    const element = document.getElementById(elementId);
    if (element) {
        const statusSpan = document.querySelector(`#${elementId}`).parentElement.querySelector('.status');
        if (statusSpan) {
            if (isActive) {
                statusSpan.classList.add('active');
            } else {
                statusSpan.classList.remove('active');
            }
        }
        document.getElementById(elementId).textContent = text;
    }
}

function updateRingStatus(text, isActive) {
    const element = document.getElementById('ringStatus');
    element.textContent = text;
    if (isActive) {
        element.classList.add('loaded');
    } else {
        element.classList.remove('loaded');
    }
}

function toggleDebug() {
    isDebugMode = !isDebugMode;
    console.log('🔍 Modo debug:', isDebugMode ? 'Activado' : 'Desactivado');
}

function resetCamera() {
    console.log('🔄 Reiniciando aplicación...');
    location.reload();
}

// ============================================
// RESPONSIVIDAD
// ============================================

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    canvasElement.width = window.innerWidth;
    canvasElement.height = window.innerHeight;
    threeCanvas.width = window.innerWidth;
    threeCanvas.height = window.innerHeight;
});

// ============================================
// INICIAR APP
// ============================================

setupFileInput();
window.addEventListener('load', initApp);
