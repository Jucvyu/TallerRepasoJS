const validateForm = () => {
    let email = document.getElementById("email").value;
    let name = document.getElementById("nombre").value;
    let doc = document.getElementById("documento").value;

    if (email === "" || name === "" || doc === "") {
        alert("Por favor, complete todos los campos obligatorios.");
        return false;
    }

    if (!email.includes("@")) {
        alert("Por favor, ingrese un correo electrónico válido.");
        return false;
    }

    let listData;
    if (localStorage.getItem("listData") == null) {
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));
    }

    for (let i = 0; i < listData.length; i++) {
        if (listData[i].email === email) {
            alert("El email ya existe");
            return false;
        }
        if (listData[i].doc === doc) {
            alert("El documento ya existe");
            return false;
        }
    }

    return true;
};

const showData = () => {
    let listData;
    if (localStorage.getItem("listData") == null) {
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));
    }
    let html = "";

    listData.forEach(function (element, index) {
        html += `<tr>
                    <td>${element.email}</td>
                    <td>${element.name}</td>
                    <td>${element.doc}</td>
                    <td>
                        <button class="btn btn-outline-danger btn-sm borrar" onclick="deleteData(${index})"> <span class="material-symbols-outlined">delete</span></button>
                        <button class="btn btn-outline-warning btn-sm editar" onclick="editData(${index})"> <span class="material-symbols-outlined">edit</span> </button>
                    </td>
                </tr>`;
    });
    document.getElementById("tableData").getElementsByTagName("tbody")[0].innerHTML = html;
};

//Create Data
document.onload = showData();

const addData = () => {
    if (validateForm() == true) {
        let email = document.getElementById("email").value;
        let name = document.getElementById("nombre").value;
        let doc = document.getElementById("documento").value;

        let listData;
        if (localStorage.getItem("listData") == null) {
            listData = [];
        } else {
            listData = JSON.parse(localStorage.getItem("listData"));
        }
        listData.push({
            email: email,
            name: name,
            doc: doc
        });
        localStorage.setItem("listData", JSON.stringify(listData));

        showData();

        document.getElementById("email").value = "";
        document.getElementById("nombre").value = "";
        document.getElementById("documento").value = "";
    }
};

//Delete Data
const deleteData = (index) => {
    let listData;
    if (localStorage.getItem("listData") == null) {
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));
    }
    if (confirm("¿Está seguro que desea borrar este registro?")) {
        listData.splice(index, 1);
        localStorage.setItem("listData", JSON.stringify(listData));

        showData();
    }
};

// Borrar Todo
const deleteAll = () => {
    if (confirm("¿Está seguro que desea borrar todos los datos?")) {
        localStorage.removeItem("listData");
        showData();
    }
};

//Edit Data
const modalEditar = new bootstrap.Modal('#modalEditar');
const formEditar = document.getElementById('formEditar');

const editData = (index) => {
    modalEditar.show();

    let listData;
    if (localStorage.getItem("listData") == null) {
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));
    }

    for (let i = 0; i < listData.length; i++) {
        if (i === index) {
            document.getElementById("editNombre").value = listData[i].name;
            document.getElementById("editDocumento").value = listData[i].doc;
            document.getElementById("editEmail").value = listData[i].email;

            formEditar.addEventListener('submit', function (event) {
                event.preventDefault();
                let nombre = document.getElementById("editNombre").value;
                let doc = document.getElementById("editDocumento").value;
                let email = document.getElementById("editEmail").value;

                if (validateFormEdit(nombre, doc, email) == true) {
                    listData[i].name = nombre;
                    listData[i].doc = doc;
                    listData[i].email = email;
                    localStorage.setItem("listData", JSON.stringify(listData));
                    modalEditar.hide();
                    showData();
                }
            });
        }
    }
}

// Validar Formulario de Editar
const validateFormEdit = (nombre, doc, email) => {
    if (email === "" || nombre === "" || doc === "") {
        alert("Por favor, complete todos los campos obligatorios.");
        return false;
    }

    if (!email.includes("@")) {
        alert("Por favor, ingrese un correo electrónico válido.");
        return false;
    }

    let listData;
    if (localStorage.getItem("listData") == null) {
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));
    }
    return true;

};