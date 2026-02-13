const btnConsultar = document.getElementById("btnConsultar");
const answer = document.getElementById("answer1");
const table = document.getElementById("tableData");

const person = {
    nombre: 'Juan Carlos Valencia',
    edad: 30,
    ciudad: 'Cali',
    profesion: 'Desarrollador'
};

btnConsultar.addEventListener("click", () => {
    const {nombre : name, ciudad : city, profesion : profession} = person;
    answer.innerHTML = `${name} es ${profession} de ${city}`;
});

let html = "";

for (const [key, value] of Object.entries(person)) {
    html += `<tr>
                <td>${key}</td>
                <td>${value}</td>
            </tr>`;
}
table.getElementsByTagName("tbody")[0].innerHTML = html;