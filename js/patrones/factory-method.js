// Patrón Factory Method
class Notificacion {
    constructor(tipo, mensaje) {
        this.tipo = tipo;
        this.mensaje = mensaje;
    }

    mostrar() {}
}

class ToastSuccess extends Notificacion {
    mostrar() {
        return `🍞 **TOAST DE ÉXITO**
═══════════════════════════
✓ Tipo: ${this.tipo}
✓ Mensaje: ${this.mensaje}
✓ Estilo: Verde con icono de check
✓ Duración: 3 segundos

Notificación creada con Factory Method`;
    }
}

class ToastError extends Notificacion {
    mostrar() {
        return `🍞 **TOAST DE ERROR**
═══════════════════════════
✗ Tipo: ${this.tipo}
✗ Mensaje: ${this.mensaje}
✗ Estilo: Rojo con icono de X
✗ Duración: 5 segundos

Notificación creada con Factory Method`;
    }
}

class ToastWarning extends Notificacion {
    mostrar() {
        return `🍞 **TOAST DE ADVERTENCIA**
═══════════════════════════
⚠ Tipo: ${this.tipo}
⚠ Mensaje: ${this.mensaje}
⚠ Estilo: Amarillo con icono de !
⚠ Duración: 4 segundos

Notificación creada con Factory Method`;
    }
}

class ToastInfo extends Notificacion {
    mostrar() {
        return `🍞 **TOAST DE INFORMACIÓN**
═══════════════════════════
ℹ Tipo: ${this.tipo}
ℹ Mensaje: ${this.mensaje}
ℹ Estilo: Azul con icono de i
ℹ Duración: 3 segundos

Notificación creada con Factory Method`;
    }
}

class AlertSuccess extends Notificacion {
    mostrar() {
        return `⚠️ **ALERT DE ÉXITO**
═══════════════════════════
✓ Tipo: ${this.tipo}
✓ Mensaje: ${this.mensaje}
✓ Estilo: Verde con borde
✓ Requiere acción del usuario

Alerta creada con Factory Method`;
    }
}

class AlertDanger extends Notificacion {
    mostrar() {
        return `⚠️ **ALERT DE PELIGRO**
═══════════════════════════
✗ Tipo: ${this.tipo}
✗ Mensaje: ${this.mensaje}
✗ Estilo: Rojo con borde
✗ Requiere confirmación

Alerta creada con Factory Method`;
    }
}

class AlertWarning extends Notificacion {
    mostrar() {
        return `⚠️ **ALERT DE ADVERTENCIA**
═══════════════════════════
⚠ Tipo: ${this.tipo}
⚠ Mensaje: ${this.mensaje}
⚠ Estilo: Amarillo con borde
⚠ Requiere atención

Alerta creada con Factory Method`;
    }
}

class AlertInfo extends Notificacion {
    mostrar() {
        return `⚠️ **ALERT DE INFORMACIÓN**
═══════════════════════════
ℹ Tipo: ${this.tipo}
ℹ Mensaje: ${this.mensaje}
ℹ Estilo: Azul con borde
ℹ Informativo

Alerta creada con Factory Method`;
    }
}

class NotificacionFactory {
    crearNotificacion(tipo, mensaje) {}
}

class ToastFactory extends NotificacionFactory {
    crearNotificacion(tipo, mensaje) {
        switch(tipo) {
            case 'success':
                return new ToastSuccess('Éxito', mensaje || 'Operación completada exitosamente');
            case 'error':
                return new ToastError('Error', mensaje || 'Ha ocurrido un error inesperado');
            case 'warning':
                return new ToastWarning('Advertencia', mensaje || 'Verifica los datos ingresados');
            case 'info':
                return new ToastInfo('Información', mensaje || 'Nueva actualización disponible');
            default:
                return new ToastInfo('Info', mensaje || 'Notificación genérica');
        }
    }
}

class AlertFactory extends NotificacionFactory {
    crearNotificacion(tipo, mensaje) {
        switch(tipo) {
            case 'success':
                return new AlertSuccess('Éxito', mensaje || '¡Bien hecho!');
            case 'danger':
                return new AlertDanger('Peligro', mensaje || '¡Cuidado! Acción no permitida');
            case 'warning':
                return new AlertWarning('Advertencia', mensaje || 'Esto no se puede deshacer');
            case 'info':
                return new AlertInfo('Información', mensaje || 'Para tu información');
            default:
                return new AlertInfo('Info', mensaje || 'Alerta del sistema');
        }
    }
}