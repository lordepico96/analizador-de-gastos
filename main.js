// Importamos los datos y las funciones del analizador.
import { gastos } from "./src/datos.js";
import {
    validarGastos, calcularTotal, calcularPromedio,
    obtenerGastoMayor, obtenerGastoMenor,
    calcularTotalesPorCategoria, obtenerCategoriaMasCostosa,
    buscarGastoPorId
} from "./src/analizador.js";

// Formatea los valores en pesos colombianos.
const moneda = valor => valor.toLocaleString("es-CO", {
    style: "currency", currency: "COP", maximumFractionDigits: 2
});

try {
    // Validamos antes de realizar cualquier cálculo.
    validarGastos(gastos);
    console.log("=== ANÁLISIS DE GASTOS ===");
    console.log("\nGASTOS REGISTRADOS:");
    console.table(gastos.map(({ id, descripcion, categoria, valor }) => ({
        id, descripcion, categoria, valor: moneda(valor)
    })));

    // Mostramos los resultados generales.
    console.log("Cantidad de gastos:", gastos.length);
    console.log("Total:", moneda(calcularTotal(gastos)));
    console.log("Promedio:", moneda(calcularPromedio(gastos)));
    const mayor = obtenerGastoMayor(gastos);
    const menor = obtenerGastoMenor(gastos);
    console.log("Gasto mayor:", mayor ? `${mayor.descripcion} - ${moneda(mayor.valor)}` : "Sin gastos");
    console.log("Gasto menor:", menor ? `${menor.descripcion} - ${moneda(menor.valor)}` : "Sin gastos");

    // Convertimos los totales por categoría en una tabla.
    console.log("\nTOTALES POR CATEGORÍA:");
    console.table(Object.entries(calcularTotalesPorCategoria(gastos)).map(([categoria, total]) => ({
        categoria, total: moneda(total)
    })));
    const costosa = obtenerCategoriaMasCostosa(gastos);
    console.log("Categoría más costosa:", costosa ? `${costosa.categoria} - ${moneda(costosa.total)}` : "Sin gastos");

    // Búsqueda por ID. Se puede indicar otro ID con npm start -- 7.
    const id = Number(process.argv[2] ?? 3);
    if (!Number.isInteger(id) || id <= 0) throw new Error("El ID debe ser un entero positivo");
    const encontrado = buscarGastoPorId(gastos, id);
    console.log(`\nBÚSQUEDA POR ID: ${id}`);
    if (encontrado) console.table([{ ...encontrado, valor: moneda(encontrado.valor) }]);
    else console.log("No se encontró el gasto.");
} catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
}
