// ============================================
// GUÍA DE CREACIÓN DE MODELOS 3D PARA ANILLOS
// ============================================

/**
 * MÉTODO 1: USAR BLENDER (RECOMENDADO)
 * =====================================
 * 
 * 1. Descarga Blender gratis: https://www.blender.org/download/
 * 
 * 2. Crear un anillo básico:
 *    - Add → Mesh → Torus
 *    - Escala según prefieras (S key)
 *    - Posiciona en origen (G key)
 * 
 * 3. Añadir detalle (opcional):
 *    - Add → Mesh → UV Sphere (para diamante)
 *    - Ubicalo arriba del anillo
 *    - Aplica material con colores
 * 
 * 4. Exportar como GLB:
 *    - File → Export → glTF Binary (.glb)
 *    - Settings:
 *      ✓ Include Animations
 *      ✓ Include All Bone Influences
 *      Include Normals: True
 *      Include Tangents: True
 * 
 * 5. Copia el archivo GLB a tu carpeta del proyecto
 * 
 * 6. En la app: Click "Cargar Anillo GLB" y selecciona
 */

/**
 * MÉTODO 2: GENERAR ANILLO CON THREE.JS
 * ======================================
 * 
 * Para crear un anillo personalizado programáticamente,
 * aquí está el código que usamos en el app:
 */

// --- Anillo de Oro Simple ---
function createGoldenRing(scene) {
    const torusGeometry = new THREE.TorusGeometry(0.4, 0.15, 32, 64);
    const torusMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffd700,        // Oro
        metalness: 0.9,         // Muy metálico
        roughness: 0.1,         // Brillante
        envMapIntensity: 1.0
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    scene.add(torus);
    return torus;
}

// --- Anillo con Diamante ---
function createDiamondRing(scene) {
    const ringGroup = new THREE.Group();

    // Anillo (banda)
    const torusGeometry = new THREE.TorusGeometry(0.35, 0.12, 32, 64);
    const torusMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffff99,        // Oro blanco
        metalness: 0.95,
        roughness: 0.05,
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    ringGroup.add(torus);

    // Diamante (octaedro)
    const diamondGeometry = new THREE.OctahedronGeometry(0.15, 4);
    const diamondMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,        // Blanco
        metalness: 0,
        roughness: 0.05,
        transparent: true,
        opacity: 0.95,
        envMapIntensity: 2.0
    });
    const diamond = new THREE.Mesh(diamondGeometry, diamondMaterial);
    diamond.position.y = 0.35;
    diamond.rotation.z = Math.PI / 4;
    ringGroup.add(diamond);

    scene.add(ringGroup);
    return ringGroup;
}

// --- Anillo de Plata Moderna ---
function createModernSilverRing(scene) {
    const ringGroup = new THREE.Group();

    // Anillo principal
    const baseGeometry = new THREE.TorusGeometry(0.38, 0.13, 64, 128);
    const baseMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xe8e8e8,        // Plata
        metalness: 0.92,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    ringGroup.add(base);

    // Ornamento central
    const ornamentGeometry = new THREE.ConeGeometry(0.18, 0.25, 32);
    const ornamentMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xcccccc,
        metalness: 0.85,
        roughness: 0.12
    });
    const ornament = new THREE.Mesh(ornamentGeometry, ornamentMaterial);
    ornament.position.y = 0.25;
    ringGroup.add(ornament);

    scene.add(ringGroup);
    return ringGroup;
}

// --- Anillo con Gema Roja ---
function createRubyRing(scene) {
    const ringGroup = new THREE.Group();

    // Anillo de oro
    const torusGeometry = new THREE.TorusGeometry(0.36, 0.11, 32, 64);
    const goldMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffaa00,
        metalness: 0.88,
        roughness: 0.12
    });
    const torus = new THREE.Mesh(torusGeometry, goldMaterial);
    ringGroup.add(torus);

    // Rubí (esfera facetada)
    const rubyGeometry = new THREE.IcosahedronGeometry(0.12, 4);
    const rubyMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xff0000,        // Rojo
        metalness: 0,
        roughness: 0.3,
        transparent: true,
        opacity: 0.95,
        envMapIntensity: 1.5
    });
    const ruby = new THREE.Mesh(rubyGeometry, rubyMaterial);
    ruby.position.y = 0.32;
    ringGroup.add(ruby);

    scene.add(ringGroup);
    return ringGroup;
}

// --- Anillo Minimalista ---
function createMinimalistRing(scene) {
    const geometry = new THREE.TorusGeometry(0.4, 0.08, 64, 128);
    const material = new THREE.MeshPhysicalMaterial({
        color: 0x222222,        // Negro mate
        metalness: 0,
        roughness: 0.9
    });
    const ring = new THREE.Mesh(geometry, material);
    scene.add(ring);
    return ring;
}

/**
 * MÉTODO 3: USAR ONLINE TOOLS
 * ===========================
 * 
 * Si no tienes Blender instalado, puedes crear anillos aquí:
 * 
 * - Tinkercad (gratis, web): https://www.tinkercad.com
 * - Nomad Sculpt (iPad/Android)
 * - Fusion 360 (gratis para estudiantes)
 * - OpenSCAD (código paramétrico, gratis)
 * 
 * Todos pueden exportar a GLB/GLTF
 */

/**
 * CONSEJOS PARA MODELOS ÓPTIMOS
 * =============================
 */

const OPTIMIZATION_TIPS = {
    geometría: {
        recomendación: "Mantén los polígonos razonables",
        detalles: [
            "Para Blender: Usa 32-64 segmentos máximo",
            "Evita geometría innecesaria",
            "Focaliza detalle donde sea visible"
        ]
    },
    
    escala: {
        recomendación: "1 unidad de Blender = 1 metro en el mundo 3D",
        detalles: [
            "Anillo típico: 0.3-0.5 unidades de diámetro",
            "El código escalará automáticamente",
            "Mantén proporciones reales"
        ]
    },
    
    posición: {
        recomendación: "Coloca el anillo en el origen (0,0,0)",
        detalles: [
            "Centro el anillo en (0,0,0)",
            "Oriéntalo para que el eje Y sea vertical",
            "El eje Z apuntará hacia la cámara"
        ]
    },
    
    materiales: {
        recomendación: "Usa PBS (Physically Based Shading)",
        detalles: [
            "Metalness: 0 (no metal) a 1 (metal puro)",
            "Roughness: 0 (espejo) a 1 (mate)",
            "Evita normales muy complejas (causa lag)"
        ]
    },
    
    texturas: {
        recomendación: "Incluye solo si son necesarias",
        detalles: [
            "Usa resoluciones bajas (512x512 máximo)",
            "El GLB empaqueta todo automáticamente",
            "Las texturas aumentan tamaño de archivo"
        ]
    }
};

/**
 * PASOS BLOOPER COMUNES
 * =====================
 */

const COMMON_MISTAKES = {
    "Anillo muy grande": "Escala a 0.3-0.5 unidades en Blender",
    "No ve el anillo": "Verifica está en origen y tamaño correcto",
    "Anillo rotado bien": "Orienta el eje Y hacia arriba",
    "Archivo muy pesado": "Reduce polígonos y quita texturas innecesarias",
    "Colores apagados": "Ajusta Metalness y Roughness",
    "Anillo pixelado": "En Blender: Shade Smooth + Bevel"
};

/**
 * EXPORTAR DESDE BLENDER (PASO A PASO)
 * ====================================
 * 
 * 1. Selecciona el anillo (clic derecho)
 * 
 * 2. File → Export → glTF Binary (.glb)
 * 
 * 3. Nombre: "anillo.glb" (simple)
 * 
 * 4. En las opciones (barra derecha):
 *    ✓ Animation: ON/OFF (según si tiene animación)
 *    ✓ Deformation Bones: ON
 *    Include Normals: Sí
 *    Include Tangents: Sí
 *    Include Animations: Sí (si tiene)
 *    Keep Original Texture Names: Sí
 * 
 * 5. Click "Export glTF Binary"
 * 
 * 6. ¡Listo! Ahora puedes cargarlo en la app
 */

/**
 * SCRIPT BLENDER PARA EXPORTAR
 * ===========================
 * 
 * Si prefieres hacerlo con script (copy-paste en Blender):
 */

const BLENDER_EXPORT_SCRIPT = `
import bpy

# Selecciona el objeto del anillo
obj = bpy.data.objects['Torus']  # Cambiar por tu nombre
bpy.context.view_layer.objects.active = obj
obj.select_set(True)

# Exporta como GLB
bpy.ops.export_scene.gltf(
    filepath="anillo.glb",
    check_existing=True,
    filter_glob="*.glb",
    use_format='GLB',
    ui_tab='EXPORT',
    export_format='GLB',
    export_image_format='PNG',
    export_texture_dir='',
    export_keep_originals=False,
    export_animations=True,
    export_all_influences=True,
    export_image_format='AUTO'
)
`;

/**
 * RECURSOS PARA DESCARGAR ANILLOS LISTOS
 * ======================================
 * 
 * Si no quieres crear uno:
 * - Sketchfab: https://sketchfab.com (busca "ring")
 * - CGTrader: https://www.cgtrader.com (algunos gratis)
 * - TurboSquid: https://www.turbosquid.com
 * 
 * Busca archivos GLB o GLTF que puedas usar
 */

// ============================================
// VALIDACIÓN DE ARCHIVO GLB
// ============================================

/**
 * Función para verificar que un GLB es válido antes de cargarlo
 */
function validateGLBFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            const arrayBuffer = e.target.result;
            const view = new Uint32Array(arrayBuffer);
            
            // GLB tiene una firma mágica: 0x46546C67 (glTF)
            const magic = view[0];
            const expectedMagic = 0x46546c67;
            
            if (magic !== expectedMagic) {
                reject(new Error("No es un archivo GLB válido"));
                return;
            }
            
            const version = view[1];
            if (version !== 2) {
                reject(new Error(`Versión GLB no soportada: ${version}`));
                return;
            }
            
            resolve({
                valid: true,
                version: version,
                size: arrayBuffer.byteLength
            });
        };
        
        reader.readAsArrayBuffer(file);
    });
}

// ============================================
// MEDIDAS ESTÁNDAR DE ANILLOS REALES
// ============================================

const RING_SIZES = {
    "Diamante típico": { diameter: 0.42, stoneSize: 0.16 },
    "Anillo delgado": { diameter: 0.38, bandWidth: 0.08 },
    "Anillo grueso": { diameter: 0.42, bandWidth: 0.16 },
    "Banda lisa": { diameter: 0.40, bandWidth: 0.12 },
    "Sello anillo": { diameter: 0.35, topSize: 0.20 }
};

/**
 * FÓRMULA PARA CREAR ANILLO CON MEDIDAS REALES
 * 
 * Para un dedo tamaño 7 (US):
 * - Diámetro interior: ~17.35mm (0.42 unidades)
 * - Ancho banda: 3-5mm típicamente
 * 
 * En Three.js:
 * const radius = 0.42;          // Radio del torus
 * const tube = diameter / 2;    // Mitad del ancho deseado
 */

console.log("✅ Guía de creación de modelos cargada");
console.log("📚 Encuentra toda la info em README.md");
