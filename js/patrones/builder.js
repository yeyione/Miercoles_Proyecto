// Patrón Builder
class Computadora {
    constructor() {
        this.procesador = '';
        this.ram = '';
        this.almacenamiento = '';
        this.tarjetaGrafica = '';
        this.fuentePoder = '';
    }

    mostrarEspecificaciones() {
        return `🖥️ **COMPUTADORA CONSTRUIDA**
═══════════════════════════
• Procesador: ${this.procesador}
• Memoria RAM: ${this.ram}
• Almacenamiento: ${this.almacenamiento || 'No especificado'}
• Tarjeta Gráfica: ${this.tarjetaGrafica || 'No tiene'}
• Fuente de Poder: ${this.fuentePoder || 'No especificada'}
═══════════════════════════
✨ PC construida exitosamente con el patrón Builder`;
    }
}

class ComputadoraBuilder {
    constructor() {
        this.computadora = new Computadora();
    }

    setProcesador(procesador) {
        this.computadora.procesador = procesador;
        return this;
    }

    setRam(ram) {
        this.computadora.ram = ram;
        return this;
    }

    setAlmacenamiento(almacenamiento) {
        this.computadora.almacenamiento = almacenamiento;
        return this;
    }

    setTarjetaGrafica(tarjetaGrafica) {
        this.computadora.tarjetaGrafica = tarjetaGrafica;
        return this;
    }

    setFuentePoder(fuentePoder) {
        this.computadora.fuentePoder = fuentePoder;
        return this;
    }

    build() {
        return this.computadora;
    }
}