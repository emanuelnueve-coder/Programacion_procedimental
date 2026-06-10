var Telefono = document. getElementById(Telefono);
var Contraseña = document. getElementById(Contraseña)
var Fecha_nacimiento = document. getElementById(Fecha_nacimiento)
var Documento_identidad = document. getElementById(Documento_identidad)
var Rol = document. getElementById(Rol)
var Profesion = document. getElementById(Profesion)
var Correo_electronico = document. getElementById(Correo_electronico)

var Nombre_completo = document. getElementById(Nombre_completo)
function ValidarDatos(Nombre_completo){
    if(Nombre_completo == '' && Telefono == '' && Contraseña == '' && Fecha_nacimiento == '' && Documento_identidad == '' && Rol == '' && Profesion == '' && Correo_electronico){
        console.log("los campos estan vacios")

    }
    else{
                if(Nombre_completo != /[a-zA-Z]/){
            console.log('los datos son incorrectos')
        }

        if (Telefono.clientHeight() > 10){
            console.log("los datos son incorrectos")
        }

        if (Correo_electronico != /(@)/){
            console.log("los datos son incorrectos")
        }

        if(Documento_identidad = /[a-zA-Z]/){
            console.log('los datos son incorrectos')
        }

        if(Contraseña.lenght() < 8){
            console.log('los datos son incorrectos')
        }

    }





}
