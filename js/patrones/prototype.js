// Patrón Prototype
class Documento {
    constructor(titulo, contenido, autor, fecha = new Date().toLocaleDateString()) {
        this.titulo = titulo;
        this.contenido = contenido;
        this.autor = autor;
        this.fecha = fecha;
        this.id = Math.random().toString(36).substr(2, 9);
        this.version = '1.0';
    }

    clone() {
        const clon = new Documento(
            this.titulo,
            this.contenido,
            this.autor,
            this.fecha
        );
        clon.id = Math.random().toString(36).substr(2, 9);
        clon.version = (parseFloat(this.version) + 0.1).toFixed(1);
        return clon;
    }

    mostrarInfo() {
        return `📋 **DOCUMENTO CLONADO (PROTOTYPE)**
═══════════════════════════
📄 Título: ${this.titulo}
🆔 ID: ${this.id}
👤 Autor: ${this.autor}
📅 Fecha: ${this.fecha}
🔄 Versión: ${this.version}
📝 Contenido: "${this.contenido}"
═══════════════════════════
✨ Objeto creado mediante clonación del prototipo original`;
    }
}

class PrototypeRegistry {
    constructor() {
        this.prototipos = {};
        this.inicializar();
    }

    inicializar() {
        // Prototipos base
        this.prototipos['reporte'] = new Documento(
            'Reporte Base',
            'Este es un reporte estándar que sirve como plantilla',
            'Admin'
        );

        this.prototipos['factura'] = new Documento(
            'Factura Plantilla',
            'Factura #XXX - Cliente: XXX - Total: $XXX',
            'Sistema'
        );

        this.prototipos['carta'] = new Documento(
            'Carta Formal',
            'Estimado [Nombre]: Por medio de la presente...',
            'Secretaría'
        );
    }

    getPrototipo(nombre) {
        return this.prototipos[nombre];
    }

    clonarPrototipo(nombre, modificaciones = {}) {
        const prototipo = this.prototipos[nombre];
        if (!prototipo) return null;

        const clon = prototipo.clone();
        
        // Aplicar modificaciones al clon
        Object.assign(clon, modificaciones);
        
        return clon;
    }
}