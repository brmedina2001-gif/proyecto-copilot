# Blog Técnico: Estructura de Datos Grafos

Un blog educativo profesional dedicado a explicar los conceptos fundamentales de la estructura de datos **Grafos** (Graphs), con ejemplos visuales interactivos y contenido técnico de alta calidad.

## 📋 Descripción del Proyecto

Este proyecto combina:
- **Contenido Técnico**: Tres artículos fundamentales sobre grafos
- **Desarrollo Web**: HTML, CSS y JavaScript responsivo
- **Control de Versiones**: Repositorio Git/GitHub
- **Visualización Interactiva**: Diagramas dinámicos de grafos y algoritmos

## 📚 Artículos Incluidos

### Post #1: Introducción a los Grafos
**Temas cubiertos:**
- Definición formal de un grafo G = (V, E)
- Componentes básicos: Nodos (vértices) y Aristas (ejes)
- Tipos de grafos:
  - Grafos No Dirigidos
  - Grafos Dirigidos
  - Grafos Ponderados
- Conceptos adicionales: Grado, Caminos, Ciclos, Grafos Conexos
- Ejemplo visual con diagrama SVG interactivo

**Enlace:** `posts/post1.html`

### Post #2: Representación de Grafos
**Temas cubiertos:**
- **Lista de Adyacencia**
  - Estructura y implementación
  - Complejidad espacial: O(V + E)
  - Ideal para grafos dispersos
- **Matriz de Adyacencia**
  - Estructura y implementación
  - Complejidad espacial: O(V²)
  - Ideal para grafos densos
- Tabla comparativa detallada
- Ejemplos prácticos en Python
- Análisis de eficiencia: cuándo usar cada una

**Enlace:** `posts/post2.html`

### Post #3: Algoritmos Fundamentales de Recorrido
**Temas cubiertos:**
- **Búsqueda por Amplitud (BFS - Breadth-First Search)**
  - Estrategia por niveles
  - Uso de colas (FIFO)
  - Encontrar camino más corto
  - Complejidad: O(V + E)
- **Búsqueda por Profundidad (DFS - Depth-First Search)**
  - Estrategia por profundidad
  - Uso de pilas (LIFO) o recursión
  - Detección de ciclos
  - Complejidad: O(V + E)
- Visualizaciones animadas e interactivas
- Tabla comparativa BFS vs DFS
- Aplicaciones prácticas

**Enlace:** `posts/post3.html`

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Diseño responsivo, gradientes, animaciones
- **JavaScript (Vanilla)**: 
  - Visualización de grafos con Canvas 2D
  - Animaciones de algoritmos
  - Navegación dinámica
  - Copiar código al portapapeles

## 📂 Estructura del Proyecto

```
blog-grafos/
├── index.html                    # Página principal
├── assets/
│   ├── css/
│   │   └── style.css            # Estilos principales
│   └── js/
│       └── script.js            # JavaScript compartido
├── posts/
│   ├── post1.html               # Introducción a Grafos
│   ├── post2.html               # Representación de Grafos
│   └── post3.html               # Algoritmos BFS y DFS
├── README.md                     # Este archivo
└── .gitignore                    # Configuración de Git
```

## 🎨 Características del Diseño

### Responsivo
- Funciona en dispositivos móviles, tablets y desktops
- Media queries para diferentes tamaños de pantalla
- Navegación adaptable

### Visual
- Paleta de colores profesional y coherente
- Gradientes atractivos en headers
- Tarjetas con efectos hover
- Diagramas interactivos con Canvas 2D

### Accesible
- Semántica HTML correcta
- Contraste suficiente de colores
- Fuentes legibles
- Navegación clara

## 🚀 Características Interactivas

1. **Visualización de Grafos**
   - Diagramas dinámicos con Canvas
   - Posicionamiento circular automático
   - Soporta grafos dirigidos y no dirigidos

2. **Animación de Algoritmos**
   - Visualización paso a paso de BFS
   - Visualización paso a paso de DFS
   - Codificación visual con colores:
     - Azul: sin visitar
     - Amarillo: procesando
     - Verde: visitado

3. **Copiar Código**
   - Botón para copiar bloques de código
   - Retroalimentación visual

4. **Navegación Inteligente**
   - Links activos en la barra de navegación
   - Navegación entre posts adyacentes
   - Volver al inicio desde cualquier parte

## 💾 Instalación y Uso

### Opción 1: Uso Local
1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/blog-grafos.git
   cd blog-grafos
   ```

2. Abre `index.html` en tu navegador web

### Opción 2: Con un Servidor Local (Recomendado)
```bash
# Con Python 3
python -m http.server 8000

# Con Python 2
python -m SimpleHTTPServer 8000

# Con Node.js (http-server)
npx http-server
```

Luego accede a `http://localhost:8000`

### Opción 3: GitHub Pages
El blog está publicado en GitHub Pages y accesible en:
- `https://tu-usuario.github.io/blog-grafos`

## 📊 Requisitos del Proyecto

✅ Mínimo 3 artículos sobre grafos
✅ Estructura técnica de alta calidad
✅ Contenido original y bien documentado
✅ Ejemplos visuales con diagramas
✅ Implementación con HTML/CSS/JavaScript
✅ Repositorio en GitHub
✅ Código limpio y bien organizado

## 🔧 Desarrollo y Extensiones Futuras

### Ideas para expandir el blog:
- [ ] Agregar más algoritmos (Dijkstra, Floyd-Warshall, etc.)
- [ ] Implementar editor interactivo de grafos
- [ ] Agregar sección de ejercicios prácticos
- [ ] Crear versión en otros idiomas
- [ ] Agregar tests unitarios
- [ ] Optimizar visualizaciones para grafos muy grandes

### Stack sugerido para expansión:
- React/Vue para interfaz más interactiva
- D3.js para visualizaciones avanzadas
- Algoritmos más complejos en WebAssembly

## 📝 Estándares de Código

- **HTML**: Semántico, bien indentado
- **CSS**: Organizados en secciones, uso de variables CSS
- **JavaScript**: Naming claro, comentarios útiles, funciones pequeñas

## 📄 Licencia

Este proyecto es educativo y de código abierto. Úsalo libremente con propósitos de aprendizaje.

## 👨‍💻 Autor

Proyecto de educación en Estructuras de Datos
Año: 2025

## 🤝 Contribuciones

¿Encontraste un error? ¿Tienes una mejora sugerida?
- Abre un issue en GitHub
- Realiza un fork y envía un pull request

## 📞 Contacto

Para preguntas o sugerencias sobre el contenido técnico, abre una issue en el repositorio.

---

**Última actualización:** Diciembre 2025

Hecho con ❤️ para aprender sobre Grafos y Desarrollo Web
