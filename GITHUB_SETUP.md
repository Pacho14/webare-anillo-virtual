# 🚀 Guía: GitHub + GitHub Pages

## 1️⃣ CREAR REPOSITORIO EN GITHUB

### Paso 1: Crear cuenta (si no tienes)
- Ve a: https://github.com
- Clic en "Sign up"
- Completa el registro

### Paso 2: Crear nuevo repositorio
1. Inicia sesión en GitHub
2. Haz clic en el **+** (arriba a la derecha)
3. Selecciona "New repository"
4. **Nombre:** `webare-anillo-virtual` (o el que prefieras)
5. **Descripción:** "Experiencia WebAR con MediaPipe Hands y Three.js"
6. **Visibilidad:** Selecciona **Public** (para GitHub Pages)
7. NO agregues .gitignore (ya tenemos uno)
8. Clic en "Create repository"

---

## 2️⃣ CONECTAR REPOSITORIO LOCAL CON GITHUB

Después de crear el repositorio en GitHub, verás una pantalla con instrucciones. Copia y ejecuta estos comandos en PowerShell:

```powershell
cd "c:\Users\Pacho\Documents\MUSEO DE PACHO\VENEZIA"

# Inicializar Git (si no está ya inicializado)
git init

# Añadir todos los archivos
git add .

# Hacer commit inicial
git commit -m "Commit inicial: WebAR Anillo Virtual v1.0"

# Añadir repositorio remoto (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/webare-anillo-virtual.git

# Cambiar rama a 'main' (GitHub usa 'main' por defecto ahora)
git branch -M main

# Hacer push al repositorio
git push -u origin main
```

### Ejemplo real:
```powershell
git remote add origin https://github.com/PachoMuseo/webare-anillo-virtual.git
```

---

## 3️⃣ HABILITAR GITHUB PAGES

### Opción A: Usar branch `main` como source (RECOMENDADO)

1. Ve a tu repositorio en GitHub
2. Clic en **Settings** (engranaje, arriba a la derecha)
3. En el menú izquierdo, busca **"Pages"**
4. En **"Build and deployment"**:
   - **Source:** Selecciona "Deploy from a branch"
   - **Branch:** Selecciona "main" 
   - **Folder:** Selecciona "/" (root)
5. Clic en "Save"
6. GitHub procesará (tarda 1-2 minutos)
7. ¡Tu sitio estará en: `https://TU_USUARIO.github.io/webare-anillo-virtual`

### Opción B: Usar branch `gh-pages`

Si prefieres usar una rama separada:

```powershell
# Crear rama gh-pages
git checkout --orphan gh-pages

# Añadir archivos
git add .
git commit -m "GitHub Pages deployment"

# Hacer push a gh-pages
git push -u origin gh-pages
```

Luego en Settings → Pages:
- Source: "Deploy from a branch"
- Branch: "gh-pages"
- Folder: "/"

---

## 4️⃣ VERIFICAR QUE FUNCIONA

1. Espera 1-2 minutos después de configurar Pages
2. Ve a: `https://TU_USUARIO.github.io/webare-anillo-virtual`
3. ¡Deberías ver tu aplicación WebAR funcando!

---

## 5️⃣ ARCHIVO PRINCIPAL PARA PAGES

GitHub Pages busca automáticamente `index.html`. Como nuestro archivo principal es `index.html`, ¡funcionará directamente!

Si quieres que abra `START.html` primero, puedes:
1. Renombrar `START.html` a `index.html`
2. O actualizar el content de `index.html` con el contenido de `START.html`

---

## 6️⃣ ACTUALIZAR REPOSITORIO (después)

Cada vez que hagas cambios:

```powershell
cd "c:\Users\Pacho\Documents\MUSEO DE PACHO\VENEZIA"

# Ver cambios
git status

# Añadir archivos modificados
git add .

# Hacer commit
git commit -m "Descripción de cambios"

# Hacer push
git push
```

Ejemplo:
```powershell
git add .
git commit -m "Mejorado detector de mano y animaciones"
git push
```

---

## 🎯 URL FINAL

Tu aplicación WebAR estará disponible en:

```
https://TU_USUARIO.github.io/webare-anillo-virtual
```

Reemplaza `TU_USUARIO` con tu nombre de usuario en GitHub.

**Ejemplo:**
```
https://PachoMuseo.github.io/webare-anillo-virtual
```

---

## 🔧 COMANDOS GIT ÚTILES

```powershell
# Ver estado actual
git status

# Ver histórico de commits
git log --oneline

# Ver configuración
git config --list

# Ver remoto configurado
git remote -v

# Cambiar URL remoto
git remote set-url origin https://github.com/TU_USUARIO/nuevo-repo.git
```

---

## ❓ PROBLEMAS COMUNES

### "fatal: not a git repository"
**Solución:** Asegúrate que estás en la carpeta correcta
```powershell
cd "c:\Users\Pacho\Documents\MUSEO DE PACHO\VENEZIA"
git init
```

### "Permission denied (publickey)"
**Solución:** Configurar SSH (alternativa: usar HTTPS como arriba)

### GitHub Pages no aparece
**Solución:** 
- Verifica que el repo es PÚBLICO
- Espera 2-3 minutos después de configurar
- Revisa Settings → Pages → Build status

### Archivo `index.html` no se abre
**Solución:**
- GitHub Pages busca `index.html` por defecto
- Verifica que existe en root
- Revisa que no hay carpetas en el path

---

## 📝 RESUMEN RÁPIDO

| Paso | Comando |
|------|---------|
| 1. Ir a carpeta | `cd "c:\Users\Pacho\Documents\MUSEO DE PACHO\VENEZIA"` |
| 2. Inicializar | `git init` |
| 3. Añadir archivos | `git add .` |
| 4. Primer commit | `git commit -m "Initial commit"` |
| 5. Añadir remoto | `git remote add origin https://github.com/USUARIO/repo.git` |
| 6. Cambiar rama | `git branch -M main` |
| 7. Hacer push | `git push -u origin main` |
| 8. GitHub Pages | Settings → Pages → main branch |

---

## 🎉 LISTO!

Una vez configurado:
- Tu repo estará en: `github.com/TU_USUARIO/webare-anillo-virtual`
- Tu sitio estará en: `TU_USUARIO.github.io/webare-anillo-virtual`
- Los cambios se actualizarán automáticamente con cada push

¡Felicidades! 🚀
