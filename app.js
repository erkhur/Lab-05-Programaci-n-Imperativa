// Array para almacenar todos los movimientos
let movimientos = [];

// Función principal que inicia el programa
function iniciarPrograma() {
    console.clear();
    console.log("💰 GESTOR DE PRESUPUESTO PERSONAL 💰");
    console.log("=====================================");
    
    let continuar = true;
    
    while (continuar) {
        // Registrar un nuevo movimiento
        registrarMovimiento();
        
        // Preguntar si desea registrar otro movimiento
        let respuesta = prompt("¿Registrar otro movimiento? (si/no):").toLowerCase();
        
        if (respuesta !== "si" && respuesta !== "sí") {
            continuar = false;
        }
    }
    
    // Mostrar resumen final
    mostrarResumen();
}

// Función para registrar un movimiento (HU1)
function registrarMovimiento() {
    let nombreValido = false;
    let tipoValido = false;
    let montoValido = false;
    
    let nombre = "";
    let tipo = "";
    let monto = 0;
    
    // Validar nombre
    while (!nombreValido) {
        nombre = prompt("Nombre del movimiento:").trim();
        
        if (nombre === "") {
            alert("Error: El nombre no puede estar vacío. Intenta nuevamente.");
        } else {
            nombreValido = true;
        }
    }
    
    // Validar tipo
    while (!tipoValido) {
        tipo = prompt("Tipo (Ingreso/Egreso):").trim().toLowerCase();
        
        if (tipo !== "ingreso" && tipo !== "egreso") {
            alert("Error: El tipo debe ser 'Ingreso' o 'Egreso'. Intenta nuevamente.");
        } else {
            tipoValido = true;
        }
    }
    
    // Validar monto
    while (!montoValido) {
        monto = parseFloat(prompt("Monto:"));
        
        if (isNaN(monto) || monto <= 0) {
            alert("Error: El monto debe ser un número mayor a cero. Intenta nuevamente.");
        } else {
            montoValido = true;
        }
    }
    
    // Guardar el movimiento
    movimientos.push({
        nombre: nombre,
        tipo: tipo,
        monto: monto
    });
    
    console.log(`Movimiento registrado: ${nombre} - ${tipo} - $${monto.toFixed(2)}`);
}

// Función para calcular el saldo total (HU2)
function calcularTotalSaldo() {
    let saldo = 0;
    
    for (let i = 0; i < movimientos.length; i++) {
        if (movimientos[i].tipo === "ingreso") {
            saldo += movimientos[i].monto;
        } else {
            saldo -= movimientos[i].monto;
        }
    }
    
    return saldo;
}

// Función para mostrar el resumen (HU2 y HU3)
function mostrarResumen() {
    console.log("\n📊 RESUMEN FINAL");
    console.log("====================");
    
    // Total de movimientos
    console.log(`Total de movimientos registrados: ${movimientos.length}`);
    
    // Saldo total
    const saldoTotal = calcularTotalSaldo();
    console.log(`Saldo total: $${saldoTotal.toFixed(2)}`);
    
    // Desglose por tipo (HU3)
    console.log("\nDesglose por tipo:");
    
    let totalIngresos = 0;
    let totalEgresos = 0;
    let maxIngreso = { monto: 0 };
    let maxEgreso = { monto: 0 };
    
    for (let i = 0; i < movimientos.length; i++) {
        const movimiento = movimientos[i];
        
        if (movimiento.tipo === "ingreso") {
            totalIngresos += movimiento.monto;
            
            // Encontrar el ingreso más alto (Logro 2)
            if (movimiento.monto > maxIngreso.monto) {
                maxIngreso = movimiento;
            }
        } else {
            totalEgresos += movimiento.monto;
            
            // Encontrar el egreso más alto (Logro 2)
            if (movimiento.monto > maxEgreso.monto) {
                maxEgreso = movimiento;
            }
        }
    }
    
    // Mostrar totales por tipo
    if (totalIngresos > 0) {
        console.log(`- Ingresos: $${totalIngresos.toFixed(2)}`);
    }
    
    if (totalEgresos > 0) {
        console.log(`- Egresos: $${totalEgresos.toFixed(2)}`);
    }
    
    // Mostrar movimientos máximos (Logro 2)
    if (maxIngreso.monto > 0) {
        console.log(`\nIngreso más alto: ${maxIngreso.nombre} - $${maxIngreso.monto.toFixed(2)}`);
    }
    
    if (maxEgreso.monto > 0) {
        console.log(`Egreso más alto: ${maxEgreso.nombre} - $${maxEgreso.monto.toFixed(2)}`);
    }
    
    // Preguntar si desea eliminar un movimiento (Logro 1)
    const eliminar = prompt("\n¿Deseas eliminar un movimiento? (si/no):").toLowerCase();
    
    if (eliminar === "si" || eliminar === "sí") {
        eliminarMovimiento();
    }
}

// Función para eliminar un movimiento por nombre (Logro 1)
function eliminarMovimiento() {
    const nombreEliminar = prompt("Ingresa el nombre del movimiento a eliminar:").trim();
    let movimientoEliminado = false;
    
    for (let i = 0; i < movimientos.length; i++) {
        if (movimientos[i].nombre.toLowerCase() === nombreEliminar.toLowerCase()) {
            movimientos.splice(i, 1);
            movimientoEliminado = true;
            console.log(`Movimiento '${nombreEliminar}' eliminado correctamente.`);
            break;
        }
    }
    
    if (!movimientoEliminado) {
        console.log(`No se encontró ningún movimiento con el nombre '${nombreEliminar}'.`);
    } else {
        // Mostrar resumen actualizado
        mostrarResumen();
    }
}