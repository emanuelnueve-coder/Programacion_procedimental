var Mensaje = document.getElementById("Mensaje");
var Email = document.getElementById("Email");

function ValidarDatos() {

    if (Mensaje.value !== "" && Email.value !== "") {

        if (Email.value.indexOf("@") == -1) {
            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El correo debe contener un '@'."
            });
            return;
        }

        console.log("Mensaje: " + Mensaje.value);
        console.log("Email: " + Email.value);

        Swal.fire({
            icon: "success",
            title: "Todo ha salido bien",
            text: "Los datos se guardaron correctamente."
        });

    } else {

        Swal.fire({
            icon: "error",
            title: "Algo salió mal",
            text: "Debes completar todos los campos."
        });
        return;

    }
}

document.getElementById("btnguardar").onclick = ValidarDatos;