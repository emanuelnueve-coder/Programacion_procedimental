var Producto = document.getElementById("Producto");
var Direccion = document.getElementById("Direccion");
var Nombre_usuario = document.getElementById("Nombre_usuario");
var Cantidad = document.getElementById("Cantidad");
var Metodo_pago = document.getElementById("Metodo_pago");
var Telefono = document.getElementById("Telefono");


function ValidarDatos() {

    if (Producto.value !== "" && Direccion.value !== "" && Nombre_usuario.value !== "" && Cantidad.value !== "" && Metodo_pago.value !== "" && Telefono.value !== "") {



        if (isNaN(Cantidad.value)) {
            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El campo Cantidad debe contener solamente números"
            });
            return;
        }


        if (isNaN(Telefono.value)) {
            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El campo Teléfono debe contener solamente números"
            });
            return;
        }


        console.log("Producto: " + Producto.value);
        console.log("Dirección: " + Direccion.value);
        console.log("Nombre usuario: " + Nombre_usuario.value);
        console.log("Cantidad: " + Cantidad.value);
        console.log("Método de pago: " + Metodo_pago.value);
        console.log("Teléfono: " + Telefono.value);


        Swal.fire({
            icon: "success",
            title: "Todo salió bien",
            text: "El pedido se guardó correctamente."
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

