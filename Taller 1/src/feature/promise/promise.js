let boton = document.getElementById("boton");
let resultado = document.getElementById("resultado");

const lastChar = (str) => {
    return new Promise((resolve, reject) => {
        if (!str) {
            reject("Entrada invalida");
            return;
        }

        let lastChar = str.slice(-1);

        if ("aeiou".includes(lastChar)) {
            resolve(lastChar);
        } else if("AEIOU".includes(lastChar)) {
            resolve(lastChar)
        }
        else {
            reject("No termina en vocal");
        }
    });
}

boton.addEventListener("click", () => {
    let string = document.getElementById("letra").value;

    if (string === "") {
        resultado.innerHTML = "Introduzca una palabra";
        return;
    }

    string = string.trim();

    lastChar(string).then(lastChar => {
        resultado.innerHTML = "Termina en vocal: " + lastChar;
    }).catch(error => {
        resultado.innerHTML = error;
    });
});

