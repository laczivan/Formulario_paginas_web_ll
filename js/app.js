console.log('Formulario');

//primero creamos nuestras funciones para cambiar el color si esta dentro o fuera del input
//naranja si esta fuera
function cambiarcolor(elementoInput){
    elementoInput.style.background = 'orange';
}//verde si esta tocando el elemento input
function regresarcolor(elementoInput){
    elementoInput.style.background = 'green';
}

//vamos a obtener cada uno de los elementos del formulario que hicismos
//creamos nuestra funcion de enviar datos
function enviardatos(){
    alert('se estan enviando los datos');

    //guardamos el formilario con todos sus inputs por su id formulario
    const form = document.getElementById('formulario');
    //estos son los ekemntos que mostraremos en consola una vez se envian
   console.log('Nombre: ', form['nombre'].value);
   console.log('Apellido:', form['apellido'].value);
   console.log('Email:', form['email'].value);
   console.log('Telefono: ', form['telefono'].value);
}