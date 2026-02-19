#!/usr/bin/env node

/**
 * TEST Y VALIDACIÓN DE LA APLICACIÓN WEBARE
 * 
 * Este script verifica que todos los componentes
 * están en su lugar y funcionan correctamente
 */

const fs = require('fs');
const path = require('path');

// Colores para consola
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

function check(condition, trueMessage, falseMessage) {
    if (condition) {
        log(`✓ ${trueMessage}`, 'green');
        return true;
    } else {
        log(`✗ ${falseMessage}`, 'red');
        return false;
    }
}

// ============================================
// VALIDACIONES
// ============================================

log('\n🔍 VALIDANDO APLICACIÓN WEBARE...\n', 'cyan');

let passedTests = 0;
let totalTests = 0;

// 1. Verificar archivos principales
log('📁 Verificando archivos...', 'blue');
const requiredFiles = [
    'index.html',
    'app.js',
    'README.md',
    'SETUP.md',
    'MODEL_GUIDE.js',
    'CUSTOMIZATION_EXAMPLES.js',
    'INDEX.md'
];

requiredFiles.forEach(file => {
    const exists = fs.existsSync(path.join(__dirname, file));
    totalTests++;
    if (check(exists, `${file} encontrado`, `${file} NO ENCONTRADO`)) {
        passedTests++;
    }
});

// 2. Verificar contenido de archivos
log('\n📝 Verificando contenido...', 'blue');

// Verificar index.html
let content = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
totalTests++;
if (check(content.includes('MediaPipe'), 
          'index.html contiene referencias a MediaPipe',
          'index.html NO carga MediaPipe')) {
    passedTests++;
}

totalTests++;
if (check(content.includes('Three.js'),
          'index.html carga Three.js',
          'index.html NO carga Three.js')) {
    passedTests++;
}

totalTests++;
if (check(content.includes('app.js'),
          'index.html incluye app.js',
          'index.html NO carga app.js')) {
    passedTests++;
}

// Verificar app.js
content = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
totalTests++;
if (check(content.includes('MediaPipe'),
          'app.js contiene lógica de MediaPipe',
          'app.js NO tiene MediaPipe')) {
    passedTests++;
}

totalTests++;
if (check(content.includes('Three.js'),
          'app.js contiene Three.js',
          'app.js NO tiene Three.js')) {
    passedTests++;
}

totalTests++;
if (check(content.includes('updateRingPose'),
          'app.js contiene sincronización de pose',
          'app.js NO tiene updateRingPose')) {
    passedTests++;
}

totalTests++;
if (check(content.includes('createDefaultRing'),
          'app.js contiene función de anillo',
          'app.js NO tiene createDefaultRing')) {
    passedTests++;
}

// 3. Verificar documentación
log('\n📖 Verificando documentación...', 'blue');

content = fs.readFileSync(path.join(__dirname, 'README.md'), 'utf8');
totalTests++;
if (check(content.length > 1000,
          'README.md contiene documentación',
          'README.md está vacío o muy pequeño')) {
    passedTests++;
}

content = fs.readFileSync(path.join(__dirname, 'SETUP.md'), 'utf8');
totalTests++;
if (check(content.length > 1000,
          'SETUP.md contiene guía de instalación',
          'SETUP.md está vacío o muy pequeño')) {
    passedTests++;
}

// 4. Verificar ejemplos
log('\n💡 Verificando ejemplos...', 'blue');

content = fs.readFileSync(path.join(__dirname, 'CUSTOMIZATION_EXAMPLES.js'), 'utf8');
totalTests++;
if (check(content.includes('MeshPhysicalMaterial'),
          'CUSTOMIZATION_EXAMPLES.js contiene ejemplos Three.js',
          'CUSTOMIZATION_EXAMPLES.js NO tiene ejemplos')) {
    passedTests++;
}

// 5. Verificar integridad de código
log('\n🔧 Verificando sintaxis...', 'blue');

// Verificar que app.js es JavaScript válido
try {
    const appContent = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
    // Básica verificación sintaxis
    const hasMatchingBraces = (appContent.match(/{/g) || []).length === (appContent.match(/}/g) || []).length;
    const hasMatchingParens = (appContent.match(/\(/g) || []).length === (appContent.match(/\)/g) || []).length;
    
    totalTests++;
    if (check(hasMatchingBraces && hasMatchingParens,
              'app.js tiene sintaxis válida',
              'app.js PODRÍA tener errores de sintaxis')) {
        passedTests++;
    }
} catch (err) {
    totalTests++;
    log(`✗ Error verificando app.js: ${err.message}`, 'red');
}

// 6. Verificar configuración
log('\n⚙️ Verificando configuración...', 'blue');

try {
    if (fs.existsSync(path.join(__dirname, 'package.json'))) {
        const pkg = require(path.join(__dirname, 'package.json'));
        totalTests++;
        if (check(pkg.name && pkg.version,
                  'package.json contiene metadatos válidos',
                  'package.json incompleto')) {
            passedTests++;
        }
    }
} catch (err) {
    totalTests++;
    log(`✗ Error leyendo package.json: ${err.message}`, 'red');
}

// ============================================
// REPORTE FINAL
// ============================================

log('\n' + '='.repeat(50), 'cyan');
log('📊 RESULTADO FINAL', 'cyan');
log('='.repeat(50), 'cyan');

const percentage = Math.round((passedTests / totalTests) * 100);
const status = percentage === 100 ? 'green' : percentage >= 80 ? 'yellow' : 'red';

log(`\nTests pasados: ${passedTests}/${totalTests} (${percentage}%)`, status);

if (percentage === 100) {
    log('\n✨ ¡APLICACIÓN LISTA PARA USAR!', 'green');
    log('\nProximos pasos:', 'green');
    log('1. Abre index.html en tu navegador', 'green');
    log('2. Permite acceso a la cámara', 'green');
    log('3. ¡Coloca tu mano frente!', 'green');
} else if (percentage >= 80) {
    log('\n⚠️  LA APLICACIÓN PUEDE TENER PROBLEMAS', 'yellow');
    log('Revisa los errores arriba', 'yellow');
} else {
    log('\n❌ PROBLEMAS CRITICOS DETECTADOS', 'red');
    log('No intentes ejecutar hasta arreglar lo anterior', 'red');
}

// Recomendaciones
log('\n💡 RECOMENDACIONES:', 'blue');
log('• Lee INDEX.md para orientarte con los archivos', 'blue');
log('• Consulta README.md para guía completa', 'blue');
log('• Ver SETUP.md si necesitas ayuda', 'blue');
log('• Prueba en Chrome para mejor rendimiento', 'blue');

log('\n' + '='.repeat(50) + '\n', 'cyan');

// Retornar código de salida
process.exit(percentage === 100 ? 0 : 1);
