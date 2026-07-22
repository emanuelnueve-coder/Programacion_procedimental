var Codigo = document.getElementById("Codigo");
var Nombre_producto = document.getElementById("Nombre_producto");
var Precio_unit = document.getElementById("Precio_unit");
var Cantidad_producto = document.getElementById("Cantidad_producto");
var Marca_producto = document.getElementById("Marca_producto");
var Categoria_producto = document.getElementById("Categoria_producto");
var Unidad_media = document.getElementById("Unidad_media");

function ValidarDatos() {

    if (Codigo.value !== "" && Nombre_producto.value !== "" && Precio_unit.value !== "" && Cantidad_producto.value !== "" && Marca_producto.value !== "" && Categoria_producto.value !== "" && Unidad_media.value !== "") {


 
        if (/[a-zA-Z]/.test(Codigo.value)) {
            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El campo Código no debe contener letras"
            });
            return;
        }


        if (isNaN(Precio_unit.value)) {
            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El campo Precio unitario debe contener solo números"
            });
            return;
        }


        if (isNaN(Cantidad_producto.value)) {
            Swal.fire({
                icon: "error",
                title: "Algo salió mal",
                text: "El campo Cantidad debe contener solo números"
            });
            return;
        }


        console.log("Código: " + Codigo.value);
        console.log("Nombre producto: " + Nombre_producto.value);
        console.log("Precio unitario: " + Precio_unit.value);
        console.log("Cantidad: " + Cantidad_producto.value);
        console.log("Marca: " + Marca_producto.value);
        console.log("Categoría: " + Categoria_producto.value);
        console.log("Unidad medida: " + Unidad_media.value);


        Swal.fire({
            icon: "success",
            title: "Todo salió bien",
            text: "El producto se guardó correctamente."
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
