// Funciones para validar y analizar los gastos.

// Comprueba que cada gasto tenga los campos y valores correctos.
export function esGastoValido(gasto) {
  return (
    gasto != null &&
    typeof gasto === "object" &&
    !Array.isArray(gasto) &&
    Number.isInteger(gasto.id) &&
    gasto.id > 0 &&
    typeof gasto.descripcion === "string" &&
    gasto.descripcion.trim() !== "" &&
    typeof gasto.categoria === "string" &&
    gasto.categoria.trim() !== "" &&
    Number.isFinite(gasto.valor) &&
    gasto.valor > 0
  );
}

// Valida el arreglo completo y evita identificadores repetidos.
export function validarGastos(gastos){

    if(!Array.isArray(gastos)){
        throw new Error("El parametro 'gastos' debe ser un Array")
    }

    if (!gastos.every(esGastoValido)) {
        throw new Error("Todos los gastos deben ser validos")
    }

    const identificadores = gastos.map((gasto) => gasto.id);

    if (new Set(identificadores).size !== identificadores.length){
        throw new Error("Los identificadores de los gastos deben ser unicos");
    }

    return true;
}

// Suma los valores usando reduce.
export function calcularTotal(gastos){
    return gastos.reduce((total, gasto) => total + gasto.valor, 0);
}

// Divide el total entre la cantidad de gastos.
export function calcularPromedio(gastos){
    if (gastos.length === 0){
        return 0;
    }
    const total = calcularTotal(gastos);
    return total / gastos.length;
}

// Compara los valores para encontrar el gasto mayor.
export function obtenerGastoMayor (gastos) {
    if (gastos.length === 0){
        return null;
    }

    return gastos.reduce((gastoMayor, gasto) =>{
        return gasto.valor > gastoMayor.valor ? gasto : gastoMayor;
    });
}

// Compara los valores para encontrar el gasto menor.
export function obtenerGastoMenor(gastos){
    if (gastos.length === 0){
        return null;
    }

    return gastos.reduce((gastoMenor, gasto) => {
        return gasto.valor < gastoMenor.valor ? gasto : gastoMenor;
    });
}

// Suma los valores usando reduce.
// Agrupa y suma los gastos por categoría.
export function calcularTotalesPorCategoria(gastos){
    return gastos.reduce((totales, gasto) => {
        const categoria = gasto.categoria.trim();

        if (!totales[categoria]) {
            totales[categoria] = 0;
        }
        totales[categoria] += gasto.valor;
        return totales;
    }, Object.create(null));

}

// Compara los totales de las categorías.
export function obtenerCategoriaMasCostosa(gastos){
    if (gastos.length === 0){
        return null;
    }

    const totales = calcularTotalesPorCategoria(gastos);

    const [categoria, total] = Object.entries(totales).reduce((mayor, actual) => {
        return actual[1] > mayor[1] ? actual : mayor;
    });

    return { categoria, total};
}

// Busca un gasto por su identificador usando find.
export function buscarGastoPorId(gastos, id){
    return gastos.find((gasto) => gasto.id === id)?? null;
}