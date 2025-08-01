import Persona from "./act.js";

class usuario extends Persona{
    nombre_usuario; contraseña; numero_banco; ingresar;
    constructor(nombre, apellido, genero, DNI, nombre_usuario, contraseña, numero_banco, ingresar ){
   this.nombre = nombre
   this.apellido = apellido
   this.genero = genero
   this.DNI = DNI
   this.nombre_usuario = nombre_usuario
   this.contraseña = contraseña
   this.numero_banco = numero_banco
 
    } 
}
export default usuario;