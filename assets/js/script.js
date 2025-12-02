// ==================== NAVEGACIÓN ACTIVA ====================
document.addEventListener('DOMContentLoaded', function() {
    // Actualizar link activo en navbar
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// ==================== ANIMACIÓN DE SCROLL ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar post cards
document.querySelectorAll('.post-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ==================== VISUALIZACIÓN DE GRAFOS ====================
class GraphVisualizer {
    constructor(canvasId, nodes, edges, directed = false) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.nodes = nodes;
        this.edges = edges;
        this.directed = directed;
        this.nodeRadius = 25;
        this.padding = 50;
        
        this.setupCanvas();
        this.draw();
    }

    setupCanvas() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = 400;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Posicionar nodos en círculo
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = Math.min(centerX, centerY) - this.padding;
        
        const positions = {};
        this.nodes.forEach((node, index) => {
            const angle = (index / this.nodes.length) * 2 * Math.PI;
            positions[node] = {
                x: centerX + radius * Math.cos(angle),
                y: centerY + radius * Math.sin(angle)
            };
        });

        // Dibujar aristas
        this.ctx.strokeStyle = '#2563eb';
        this.ctx.lineWidth = 2;
        
        this.edges.forEach(edge => {
            const [from, to] = edge;
            const startPos = positions[from];
            const endPos = positions[to];
            
            this.drawEdge(startPos, endPos, from, to);
        });

        // Dibujar nodos
        this.nodes.forEach(node => {
            const pos = positions[node];
            this.drawNode(pos.x, pos.y, node);
        });
    }

    drawEdge(start, end, from, to) {
        const angle = Math.atan2(end.y - start.y, end.x - start.x);
        
        // Ajustar para que no atraviese los nodos
        const startX = start.x + this.nodeRadius * Math.cos(angle);
        const startY = start.y + this.nodeRadius * Math.sin(angle);
        const endX = end.x - this.nodeRadius * Math.cos(angle);
        const endY = end.y - this.nodeRadius * Math.sin(angle);

        this.ctx.beginPath();
        this.ctx.moveTo(startX, startY);
        this.ctx.lineTo(endX, endY);
        this.ctx.stroke();

        // Dibujar flecha si es dirigido
        if (this.directed) {
            this.drawArrow(endX, endY, angle);
        }
    }

    drawArrow(x, y, angle) {
        const arrowSize = 15;
        const arrowAngle = 0.4;

        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
        this.ctx.lineTo(
            x - arrowSize * Math.cos(angle - arrowAngle),
            y - arrowSize * Math.sin(angle - arrowAngle)
        );
        this.ctx.moveTo(x, y);
        this.ctx.lineTo(
            x - arrowSize * Math.cos(angle + arrowAngle),
            y - arrowSize * Math.sin(angle + arrowAngle)
        );
        this.ctx.stroke();
    }

    drawNode(x, y, label) {
        // Nodo
        this.ctx.fillStyle = '#2563eb';
        this.ctx.beginPath();
        this.ctx.arc(x, y, this.nodeRadius, 0, 2 * Math.PI);
        this.ctx.fill();

        // Borde
        this.ctx.strokeStyle = '#1e40af';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        // Texto
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(label, x, y);
    }
}

// ==================== ANIMACIÓN DE ALGORITMOS ====================
class AlgorithmVisualizer {
    constructor(canvasId, nodes, edges) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.nodes = nodes;
        this.edges = edges;
        this.nodeRadius = 25;
        this.padding = 50;
        this.visitedNodes = new Set();
        this.currentNode = null;
        this.queue = [];
        this.stack = [];
        
        this.setupCanvas();
        this.calculatePositions();
    }

    setupCanvas() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = 400;
    }

    calculatePositions() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = Math.min(centerX, centerY) - this.padding;
        
        this.positions = {};
        this.nodes.forEach((node, index) => {
            const angle = (index / this.nodes.length) * 2 * Math.PI;
            this.positions[node] = {
                x: centerX + radius * Math.cos(angle),
                y: centerY + radius * Math.sin(angle)
            };
        });
    }

    draw(highlightedNodes = new Set(), currentNode = null) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Dibujar aristas
        this.ctx.strokeStyle = '#cbd5e1';
        this.ctx.lineWidth = 2;
        
        this.edges.forEach(edge => {
            const [from, to] = edge;
            const startPos = this.positions[from];
            const endPos = this.positions[to];
            
            this.ctx.beginPath();
            this.ctx.moveTo(startPos.x, startPos.y);
            this.ctx.lineTo(endPos.x, endPos.y);
            this.ctx.stroke();
        });

        // Dibujar nodos
        this.nodes.forEach(node => {
            const pos = this.positions[node];
            let color = '#2563eb';
            
            if (currentNode === node) {
                color = '#f59e0b'; // Amarillo para nodo actual
            } else if (highlightedNodes.has(node)) {
                color = '#10b981'; // Verde para visitados
            }

            this.drawNode(pos.x, pos.y, node, color);
        });
    }

    drawNode(x, y, label, color = '#2563eb') {
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.arc(x, y, this.nodeRadius, 0, 2 * Math.PI);
        this.ctx.fill();

        this.ctx.strokeStyle = '#1e40af';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(label, x, y);
    }

    async animateBFS(startNode, adjList) {
        const queue = [startNode];
        const visited = new Set();
        visited.add(startNode);
        
        while (queue.length > 0) {
            const node = queue.shift();
            this.draw(visited, node);
            
            await this.sleep(800);
            
            const neighbors = adjList[node] || [];
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
        
        this.draw(visited, null);
    }

    async animateDFS(startNode, adjList) {
        const visited = new Set();
        
        const dfsHelper = async (node) => {
            visited.add(node);
            this.draw(visited, node);
            
            await this.sleep(800);
            
            const neighbors = adjList[node] || [];
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    await dfsHelper(neighbor);
                }
            }
        };
        
        await dfsHelper(startNode);
        this.draw(visited, null);
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// ==================== COPIAR CÓDIGO ====================
function setupCodeCopy() {
    const codeBlocks = document.querySelectorAll('.code-block');
    
    codeBlocks.forEach(block => {
        const copyBtn = document.createElement('button');
        copyBtn.textContent = '📋 Copiar';
        copyBtn.className = 'copy-btn';
        copyBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            padding: 8px 15px;
            background-color: #2563eb;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.9rem;
            font-weight: 600;
            transition: background-color 0.3s;
        `;

        copyBtn.addEventListener('mouseover', () => {
            copyBtn.style.backgroundColor = '#1e40af';
        });

        copyBtn.addEventListener('mouseout', () => {
            copyBtn.style.backgroundColor = '#2563eb';
        });

        copyBtn.addEventListener('click', () => {
            const code = block.textContent;
            navigator.clipboard.writeText(code).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = '✓ Copiado';
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                }, 2000);
            });
        });

        block.style.position = 'relative';
        block.appendChild(copyBtn);
    });
}

setupCodeCopy();
