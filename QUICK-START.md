# 🚀 Guía de Inicio Rápido

## Ejecutar el Blog Localmente

El Blog de Grafos es un sitio web estático que puede ejecutarse directamente abriendo los archivos en un navegador.

### Opción 1: Abrir Directamente (Más Simple)

1. Navega a la carpeta `blog-grafos`
2. Haz doble clic en `index.html`
3. Tu navegador abrirá el blog automáticamente

**Ventaja:** No requiere software adicional  
**Desventaja:** Algunos navegadores pueden tener restricciones de CORS

### Opción 2: Usar Python (Recomendado)

#### En Windows con PowerShell:

```powershell
# Navegar a la carpeta del proyecto
cd C:\Users\bdmedinaa\Documents\proyecto-copilot\blog-grafos

# Ejecutar servidor local
# Si tienes Python 3.x instalado
python -m http.server 8000

# Si tienes Python 2.x instalado
python -m SimpleHTTPServer 8000

# Luego abre tu navegador en:
# http://localhost:8000
```

#### Si no reconoce Python:

```powershell
# Buscar ubicación de Python
Get-Command python

# Si no funciona, intenta:
python3 -m http.server 8000
```

### Opción 3: Usar Node.js (Si está instalado)

```powershell
# Instalar http-server globalmente (primera vez)
npm install -g http-server

# Ejecutar servidor
http-server

# Abrir en el navegador
# http://localhost:8080
```

### Opción 4: Usar Live Server en VS Code

1. Instala la extensión "Live Server" (5Antml - Ritwick Dey)
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"
4. El blog se abrirá en tu navegador

## Navegación del Blog

### Página Principal (`index.html`)
- Vista general del blog
- Tarjetas con previa de los 3 posts
- Sección "Sobre" el blog
- Links de navegación

### Post #1: Introducción a los Grafos (`posts/post1.html`)
**Contenido:**
- Definición formal de grafos
- Nodos y aristas
- Tipos de grafos
- Diagrama interactivo

**Visualizaciones:**
- Grafo no dirigido con 5 nodos

### Post #2: Representación de Grafos (`posts/post2.html`)
**Contenido:**
- Lista de adyacencia
- Matriz de adyacencia
- Comparación de eficiencia
- Ejemplos de código

**Visualizaciones:**
- Tablas comparativas
- Ejemplos de código copiables

### Post #3: Algoritmos BFS y DFS (`posts/post3.html`)
**Contenido:**
- Búsqueda por amplitud (BFS)
- Búsqueda por profundidad (DFS)
- Comparación de algoritmos
- Aplicaciones prácticas

**Visualizaciones:**
- Animación interactiva de BFS
- Animación interactiva de DFS
- Tabla comparativa

## Funcionalidades Interactivas

### 1. Visualización de Grafos
- Haz clic en "Iniciar BFS" o "Iniciar DFS" para ver la animación
- Observa cómo se colorean los nodos:
  - **Azul**: Sin visitar
  - **Naranja/Amarillo**: Procesando
  - **Verde**: Visitado

### 2. Copiar Código
- Todos los bloques de código tienen un botón "📋 Copiar"
- Haz clic para copiar el código al portapapeles
- Recibiras confirmación "✓ Copiado"

### 3. Navegación Responsiva
- La navbar se adapta a diferentes tamaños de pantalla
- En móviles, se comprime automáticamente
- Los links activos se resaltan en azul

## Estructura de Archivos

```
blog-grafos/
│
├── index.html              # Página de inicio
│
├── assets/
│   ├── css/
│   │   └── style.css      # Estilos CSS (1100+ líneas)
│   │                      # Variables, responsive, animaciones
│   │
│   └── js/
│       └── script.js      # JavaScript (400+ líneas)
│                          # Canvas, animaciones, interactividad
│
├── posts/
│   ├── post1.html         # Post 1: Introducción a Grafos
│   ├── post2.html         # Post 2: Representación
│   └── post3.html         # Post 3: Algoritmos BFS/DFS
│
├── README.md              # Documentación del proyecto
├── GITHUB-SETUP.md        # Instrucciones para GitHub
├── QUICK-START.md         # Este archivo
└── .gitignore             # Configuración de Git
```

## Requisitos del Sistema

### Mínimos:
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a Internet (solo para la primera carga)

### Recomendados:
- Python 3.7+ O Node.js 14+
- Editor de código (VS Code, Sublime, etc.)
- Git 2.30+

## Navegadores Compatibles

| Navegador | Versión Mínima | Estado |
|-----------|----------------|---------|
| Chrome    | 60+            | ✅ Totalmente soportado |
| Firefox   | 60+            | ✅ Totalmente soportado |
| Safari    | 12+            | ✅ Totalmente soportado |
| Edge      | 15+            | ✅ Totalmente soportado |
| IE 11     | N/A            | ⚠️ Parcialmente soportado |

## Solución de Problemas

### El blog se carga pero no ve estilos
- **Causa:** Archivos CSS no se cargan correctamente
- **Solución:** 
  - Verifica que estés usando un servidor local (no abras HTML directamente)
  - Recarga la página (Ctrl+F5 para limpiar caché)
  - Abre la consola (F12) para ver errores

### Las visualizaciones no funcionan
- **Causa:** JavaScript deshabilitado
- **Solución:**
  - Habilita JavaScript en configuración del navegador
  - Algunos navegadores lo piden al abrir archivos locales

### La página se ve deformada en móvil
- **Causa:** Problema de responsive design
- **Solución:**
  - Asegúrate de que la meta viewport está en el HEAD (está incluido)
  - Recarga la página
  - Prueba en modo dispositivo (F12 -> Responsive design)

### Botones de animación no responden
- **Causa:** JavaScript no cargado
- **Solución:**
  - Abre la consola (F12)
  - Busca mensajes de error en rojo
  - Verifica que script.js se carga correctamente

## Consejos de Desarrollo

### Para Editar los Posts:

1. Abre el archivo HTML con un editor de texto
2. Modifica el contenido en la sección `.post-body`
3. Guarda y recarga el navegador (Ctrl+F5)

### Para Cambiar Estilos:

1. Abre `assets/css/style.css`
2. Las variables de color están en `:root`
3. Busca la sección que quieras cambiar (está comentada)
4. Guarda y verás los cambios inmediatamente

### Para Agregar Nuevas Visualizaciones:

1. En JavaScript, hay clases `GraphVisualizer` y `AlgorithmVisualizer`
2. Ejemplo de uso en los posts
3. Puedes crear nuevas instancias con diferentes parámetros

## Próximos Pasos

1. **Publicar en GitHub:**
   - Sigue las instrucciones en `GITHUB-SETUP.md`

2. **Habilitar GitHub Pages:**
   - Tu blog estará disponible en línea gratuitamente

3. **Compartir el Blog:**
   - Comparte el enlace de GitHub Pages
   - Comparte el repositorio en redes sociales

4. **Mejorar el Blog:**
   - Agrega más posts
   - Incorpora más visualizaciones
   - Implementa búsqueda de posts
   - Agrega sección de comentarios

## Contacto y Soporte

¿Encuentras un problema?
1. Abre la consola del navegador (F12)
2. Copia el mensaje de error
3. Crea un issue en GitHub

---

**¡Disfruta del Blog de Grafos!** 🎓

Para más información, consulta el README.md
