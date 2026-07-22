var Ventas = document.getElementById("Ventas");
var Fecha = document.getElementById("Fecha");
var Ingresos = document.getElementById("Ingresos");
var Egresos = document.getElementById("Egresos");
var Concepto = document.getElementById("Concepto");
var Valor = document.getElementById("Valor");

function ValidarDatos() {

    if (Ventas.value !== "" && Fecha.value !== "" && Ingresos.value !== "" && Egresos.value !== "" && Concepto.value !== "" && Valor.value !== "") {

        if (/[a-zA-Z]/.test(Ventas.value)) {
            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El campo Ventas no debe contener letras"
            });
            return;
        }

        if (/[a-zA-Z]/.test(Ingresos.value)) {
            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El campo Ingresos no debe contener letras"
            });
            return;
        }

        if (/[a-zA-Z]/.test(Egresos.value)) {
            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El campo Egresos no debe contener letras"
            });
            return;
        }

        if (/[a-zA-Z]/.test(Valor.value)) {
            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El campo Valor no debe contener letras"
            });
            return;
        }


        Swal.fire({
            icon: "success",
            title: "Todo salió bien",
            text: "Los datos se guardaron correctamente."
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