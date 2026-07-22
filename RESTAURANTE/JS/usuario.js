var Telefono = document.getElementById("Telefono");
var Contraseña = document.getElementById("Contraseña");
var Fecha_nacimiento = document.getElementById("Fecha_nacimiento");
var Documento_identidad = document.getElementById("Documento_identidad");
var Rol = document.getElementById("Rol");
var Profesion = document.getElementById("Profesion");
var Correo_electronico = document.getElementById("Correo_electronico");
var Direccion = document.getElementById("Direccion");


function ValidarDatos() {

    if (Telefono.value !== "" && Contraseña.value !== "" && Fecha_nacimiento.value !== "" && Documento_identidad.value !== "" && Rol.value !== "" && Profesion.value !== "" && Correo_electronico.value !== "" && Direccion.value !== "") {


        if (isNaN(Telefono.value)) {

            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El teléfono debe contener solamente números."
            });

            return;
        }


        if (isNaN(Documento_identidad.value)) {

            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El documento de identidad debe contener solamente números."
            });

            return;
        }


        if (Correo_electronico.value.indexOf("@") == -1) {

            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El correo electrónico debe contener un '@'."
            });

            return;
        }


        console.log("Teléfono: " + Telefono.value);
        console.log("Contraseña: " + Contraseña.value);
        console.log("Fecha nacimiento: " + Fecha_nacimiento.value);
        console.log("Documento: " + Documento_identidad.value);
        console.log("Rol: " + Rol.value);
        console.log("Profesión: " + Profesion.value);
        console.log("Correo: " + Correo_electronico.value);
        console.log("Dirección: " + Direccion.value);


        Swal.fire({
            icon: "success",
            title: "Todo salió bien",
            text: "El usuario se registró correctamente."
        });


    } else {


        Swal.fire({
            icon: "error",
            title: "Algo salió mal",
            text: "Todos los campos son obligatorios."
        });

        return;

    }
}


document.getElementById("btnguardar").onclick = ValidarDatos;