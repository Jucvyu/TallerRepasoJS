let btn = document.getElementById("boton");
let resultado = document.getElementById("resultado");

function doubleNumber(number) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isNaN(number)) {
                reject("El valor no es un número");
                return;
            }

            resolve(number * 2);
        }, 3000);
    })
}

async function showAnswer() {
    try {
        resultado.innerHTML = "Cargando..."
        const input = document.getElementById("number");
        const value = input.value.trim();

        if (value === "") {
            resultado.innerHTML = "Ingresa un número";
            return;
        }

        const double = await doubleNumber(value);

        resultado.innerHTML = double
    } catch (error) {
        resultado.innerHTML = error
    }
}
