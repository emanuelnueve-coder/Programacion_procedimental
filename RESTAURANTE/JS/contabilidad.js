var Fecha = document. getElementById(Fecha)
var Ingresos = document. getElementById(Ingresos)
var Egresos = document. getElementById(Egresos)
var Concepto = document. getElementById(Concepto)
var Valor = document. getElementById(Valor)


var Ventas = document. getElementById(Ventas)
function ValidarDatos (Ventas){
    if (Ventas == ' ' && Fecha == '' && Ingresos == '' && Egresos == '' && valor == ''){
        console.log("los campos estan vacios")
    } 
    else{
    if (Fecha == /[a-zA-Z]/){
        console.log("Los datos son incorrectos")
    }

    if(Ingresos == /[a-zA-Z]/){
        console.log('los datos son incorrectos')
    }

    if(Egresos == /[a-zA-Z]/){
        console.log('los datos son incorrectos')
    }

    if(Valor == /[a-zA-Z]/){
        console.log('los datos son incorrectos')
    }
       
    }


}
