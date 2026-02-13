let baseDatos1 = ['Canada', 'EUA', 'Mexico', 'Ecuador', 'Brazil', 'Argentina', 'Uruguay'];
let baseDatos2 = ['Japón', 'Irán', 'Corea del Sur', 'Alemania', 'Croacia', 'España', 'Inglaterra', 'Colombia'];

const showData = () => {
    let html = "";

    baseDatos1.forEach(function (element, index) {
        html += `<tr>
                    <td>${index + 1}</td>
                    <td>${element}</td>
                </tr>`;
    });
    document.getElementById("tableData").getElementsByTagName("tbody")[0].innerHTML = html;

    let html2 = "";
    baseDatos2.forEach(function (element, index) {
        html2 += `<tr>
                    <td>${index + 1}</td>
                    <td>${element}</td>
                </tr>`;
    });
    document.getElementById("tableData2").getElementsByTagName("tbody")[0].innerHTML = html2;
};

window.addEventListener("load", showData);

let resultado = document.getElementById("answer1");
const btnConsultar = document.getElementById("btnConsultar");

btnConsultar.addEventListener("click", () => {
    const pais = document.getElementById("bd1-query").value.toLowerCase();

    if (pais === "") {
        resultado.innerHTML = "Introduzca un nombre";
        return;
    }
    FindDataBD1(pais, findedData, FindDataBD2);
});

const findedData = () => {
    resultado.innerHTML = `País encontrado`;
}

const FindDataBD1 = (pais, callbackFindedData, callbackFindBD2) => {
    const exist = baseDatos1.some(element => 
        element.toLocaleLowerCase().trim() === pais.toLocaleLowerCase().trim()
    );

    if (exist) {
        callbackFindedData();
    } else {
        callbackFindBD2(pais, callbackFindedData);
    }
}

const FindDataBD2 = (pais, callbackFindedData) => {

    const exist = baseDatos2.some(element =>
        element.toLocaleLowerCase().trim() === pais.toLocaleLowerCase().trim()
    );

    if (exist) {
        callbackFindedData();
    } else{
        resultado.innerHTML = "No se encontró ningún resultado";
    }
}

// const searchDataBD1 = () => {
//     let nombre = document.getElementById("bd1-query").value.toLowerCase();

//     return new Promise((resolve, reject) => {

//         if (nombre === "") {
//             reject("Introduzca un nombre");
//             return;
//         }

//         const index = baseDatos1.findIndex(element =>
//             element.toLowerCase().includes(nombre)
//         );

//         if (index === -1) {
//             reject("No se encontró ningún resultado");
//         } else {
//             resolve(index);
//         }
//     })
// };

// let btnConsultar = document.getElementById("btnConsultar");

// btnConsultar.addEventListener("click", () => {
//     searchDataBD1().then(index => {
//         resultado.innerHTML = `Resultado: ${index + 1}`;
//     }).catch(error => {
//         resultado.innerHTML = error;
//     });
// });