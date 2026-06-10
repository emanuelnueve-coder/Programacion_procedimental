var Producto = document. getElementById("Producto")
var Direccion = document. getElementById("Direccion")
var Nombre_usuario = document. getElementById("Nombre_usuario")
var Cantidad = document. getElementById("Cantidad")
var Metodo_pago = document. getElementById("Metodo_pago")
var Telefono = document. getElementById("Telefono")

function ValidarDatos (Nombre_usuario){
    if(Producto == '' && Direccion == '' && Nombre_usuario == '' && Cantidad == '' && Metodo_pago == '' && Telefono == ''){
        console.log("los campos estan vacios")

    }
    else {
        if(Nombre_usuario != /[a-zA-Z]/){
            console.log('los datos son incorrectos')

        }

        if(Telefono.lenght() >10){
            console.log("los datos son incorrectos")

        }

        if(Metodo_pago != /[a-zA-Z]/){
            console.log("los datos son incorrectos")
        }

        if(Metodo_pago != /[a-zA-Z]/){
            console.log("los datos son incorrectos")
        }

         if(Metodo_pago != /[a-zA-Z]/){
            console.log("los datos son incorrectos")
        }

        
    }

}

