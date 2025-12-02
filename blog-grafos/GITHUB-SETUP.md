# 📋 Instrucciones para Publicar en GitHub

Este archivo contiene los pasos necesarios para publicar el Blog de Grafos en GitHub.

## Requisitos Previos

1. **Git instalado** en tu computadora
   - Descargar desde: https://git-scm.com/download/win
   - Instalar con opciones por defecto

2. **Cuenta de GitHub**
   - Crear en: https://github.com/signup
   - Verificar el correo electrónico

3. **Git configurado localmente**
   ```powershell
   git config --global user.name "Tu Nombre"
   git config --global user.email "tu-email@example.com"
   ```

## Pasos para Publicar

### Paso 1: Crear el Repositorio en GitHub

1. Ve a https://github.com/new
2. Rellena los siguientes campos:
   - **Repository name**: `blog-grafos`
   - **Description**: "Blog Técnico: Estructura de Datos Grafos"
   - **Public**: Selecciona esta opción (para que sea público)
   - **Initialize this repository with**: NO selecciones nada (ya tenemos archivos)

3. Haz clic en "Create repository"

### Paso 2: Inicializar Git Localmente

Abre PowerShell en la carpeta del proyecto y ejecuta:

```powershell
# Navegar a la carpeta del proyecto
cd C:\Users\bdmedinaa\Documents\proyecto-copilot\blog-grafos

# Inicializar git
git init

# Agregar todos los archivos
git add .

# Crear primer commit
git commit -m "Inicial: Blog técnico sobre Grafos con 3 posts"
```

### Paso 3: Conectar con GitHub

Después de crear el repositorio en GitHub, ejecuta:

```powershell
# Reemplaza 'tu-usuario' con tu nombre de usuario de GitHub
git remote add origin https://github.com/tu-usuario/blog-grafos.git

# Cambiar rama a 'main' (GitHub usa main por defecto)
git branch -M main

# Subir al repositorio
git push -u origin main
```

### Paso 4: Habilitar GitHub Pages (Opcional pero Recomendado)

Esto permite publicar el blog como sitio web gratuito:

1. Ve a https://github.com/tu-usuario/blog-grafos/settings
2. En el menú lateral, haz clic en **"Pages"**
3. En "Source", selecciona:
   - **Branch**: main
   - **Folder**: / (root)
4. Haz clic en "Save"

Tu sitio estará disponible en: `https://tu-usuario.github.io/blog-grafos`

### Paso 5: Verificar la Publicación

1. Ve a tu repositorio: `https://github.com/tu-usuario/blog-grafos`
2. Deberías ver todos los archivos del proyecto
3. Si habilitaste Pages, espera ~5 minutos y verifica tu sitio en GitHub Pages

## Actualizar el Blog (Después de cambios)

Cada vez que hagas cambios, puedes actualizar GitHub con:

```powershell
# Ver cambios
git status

# Agregar cambios
git add .

# Crear commit con descripción
git commit -m "Descripción de los cambios realizados"

# Subir a GitHub
git push origin main
```

## Solución de Problemas

### Error: "fatal: not a git repository"
- Asegúrate de estar en la carpeta correcta
- Ejecuta `git init` nuevamente

### Error: "Permission denied (publickey)"
- Necesitas agregar una clave SSH
- Alternativamente, usa HTTPS en lugar de SSH

### El sitio GitHub Pages no aparece
- Espera 5-10 minutos después de habilitar Pages
- Verifica que el branch sea "main" y la carpeta sea "/"
- Recarga la página de Settings en GitHub

## Estructura de Commits Recomendada

Para mantener un historial limpio:

```
Initial: Blog técnico sobre Grafos con 3 posts
├── feat: Agregar visualización interactiva de BFS
├── fix: Corregir responsive en móviles
├── docs: Actualizar README con instrucciones
└── style: Mejorar paleta de colores
```

## Comandos Git Útiles

```powershell
# Ver historial de commits
git log --oneline

# Ver estado actual
git status

# Deshacer último commit (antes de push)
git reset HEAD~1

# Crear una rama nueva
git checkout -b nombre-rama

# Cambiar entre ramas
git checkout nombre-rama

# Eliminar archivos del seguimiento
git rm --cached archivo.txt
```

## Publicación en Otros Servicios

### Vercel
1. Ve a https://vercel.com
2. Conecta tu cuenta de GitHub
3. Importa el repositorio `blog-grafos`
4. Vercel publicará automáticamente

### Netlify
1. Ve a https://netlify.com
2. Haz clic en "New site from Git"
3. Conecta GitHub y selecciona el repositorio
4. Netlify publicará automáticamente

### CloudFlare Pages
1. Ve a https://pages.cloudflare.com
2. Conecta GitHub
3. Selecciona el repositorio
4. CloudFlare publicará automáticamente

## Información Adicional

- **Documentación de GitHub**: https://docs.github.com
- **Documentación de Git**: https://git-scm.com/book/es/v2
- **Guía de Markdown**: https://guides.github.com/features/mastering-markdown/

---

**Nota:** Reemplaza `tu-usuario` con tu nombre de usuario real de GitHub en todos los comandos y URLs.
