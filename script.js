// Función para calcular el total de exámenes seleccionados
function calculateTotal() {
    let total = 0;
    
    // Sumar valores de checkboxes seleccionados
    $('.exam-checkbox:checked').each(function() {
        total += parseInt($(this).val());
    });
    
    // Formatear y mostrar total
    $('#totalAmount').text('$' + total.toLocaleString('es-CL'));
}

// Document ready con jQuery
$(document).ready(function() {
    console.log('Portafolio de Daniela González - Cargado');
    
    // Smooth scroll para enlaces internos
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        
        const target = this.hash;
        const $target = $(target);
        
        $('html, body').stop().animate({
            'scrollTop': $target.offset().top - 80
        }, 800, 'swing', function() {
            window.location.hash = target;
        });
    });
    
    // Calcular total al cambiar checkboxes de exámenes
    $('.exam-checkbox').on('change', function() {
        calculateTotal();
    });
    
    // Inicializar total en 0
    calculateTotal();
    
    // Manejo del botón "Guardar Ficha" en modal
    $('#saveRecord').on('click', function() {
        const patientName = $('#patientName').val();
        const selectedExams = [];
        let totalAmount = 0;
        
        // Obtener exámenes seleccionados
        $('.exam-checkbox:checked').each(function() {
            const examName = $(this).next('label').text().split(' - ')[0];
            const examPrice = parseInt($(this).val());
            selectedExams.push(examName);
            totalAmount += examPrice;
        });
        
        if (patientName && selectedExams.length > 0) {
            // Crear mensaje de confirmación
            let message = `Ficha guardada para: ${patientName}\n\n`;
            message += `Exámenes realizados:\n`;
            selectedExams.forEach(exam => {
                message += `• ${exam}\n`;
            });
            message += `\nTotal a pagar: $${totalAmount.toLocaleString('es-CL')}`;
            
            // Mostrar alerta con detalles
            alert(message);
            
            // Cerrar modal después de guardar
            $('#demoModal').modal('hide');
            
            // Resetear formulario
            $('#patientName').val('');
            $('#patientRut').val('');
            $('#attentionDate').val('');
            $('.exam-checkbox').prop('checked', false);
            calculateTotal();
        } else {
            alert('Por favor, complete el nombre del paciente y seleccione al menos un examen.');
        }
    });
    
    // Manejo del formulario de contacto
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Validación simple
        const name = $(this).find('input[type="text"]').val();
        const email = $(this).find('input[type="email"]').val();
        const message = $(this).find('textarea').val();
        
        if (name && email && message) {
            // Simulación de envío
            alert('¡Gracias por tu mensaje! Te contactaré pronto.');
            $(this)[0].reset();
        } else {
            alert('Por favor, complete todos los campos del formulario.');
        }
    });
    
    // Efecto hover en tarjetas de proyecto
    $('.other-projects .card').hover(
        function() {
            $(this).css('transform', 'translateY(-5px)');
        },
        function() {
            $(this).css('transform', 'translateY(0)');
        }
    );
    
    // Actualizar año en footer
    const currentYear = new Date().getFullYear();
    $('footer p:first-child').html(`&copy; ${currentYear} Daniela González Campos. Todos los derechos reservados.`);
});