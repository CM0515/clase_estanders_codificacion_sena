const { formatDate } = require("./utils/utils");

/**
 * Funcion encargada de calcular la suma de dado dos numeros enteros
 * @param {*} numeroA 
 * @param {*} numeroB 
 * @returns retorna la suma de numeroA y numeroB
 */
function calcularSuma(numeroA, numeroB) {
    return numeroA + numeroB;
}

/**
 * Funcion que muestra la fecha actual en consola
 */
function showDate() {
    console.log("Fecha actual: " + formatDate(new Date()));
}

/**
 * Funcion que suma dos valores de forma moderna
 * @param {*} a 
 * @param {*} b 
 * @returns 
 */
const suma = (a, b) => a + b;

/**
 * Funcion que obtiene datos meteorologicos de una API externa
 * @returns json con la informacion de meteodata
 */
async function getMeteoData() {
    try {
        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=4.61&longitude=-74.08&hourly=temperature_2m", {
            method: "GET"
        });
        const data = await response.json();
        console.log("Datos meteo:", data);
        return data;

    } catch (error) {
        console.error("Error fetching meteo data:", error);
    }
}

function calcularSiUnEsPar(numero) {
    return numero % 2 == 0;
}


console.log("El numero es par?", calcularSiUnEsPar(3));


module.exports = {
    calcularSuma,
    showDate,
    suma,
    getMeteoData
}