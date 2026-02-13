function getUserByID(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const users = [{ id: 1, name: "Ana", rol: "Aprendiz" }, { id: 2, name: "Carlos", rol: "Instructor" }];

            const user = users.find(u => u.id === id);

            if (user) {
                resolve(user);
            } else{
                reject(new Error("Usuario no encontrado"));
            }
        }, 3000);
    });
}
async function showUser(id) {
    try {
        console.log("Buscando usuario...");

        const user = await getUserByID(id);

        console.log("Resolve => Usuario encontrado", user)
    } catch (error) {
        console.log("Reject => Error", error.message);
    } finally {
        console.log("Proceso terminado.")
    }
}

showUser(1);
showUser(7);