const diccionarios = [ 
        mayusculas = ["Q", "W", "E","R","T","Y","U","I","O","P","A","S","D","F","G","H","J","K","L","Z","X","C","V","B","N","M"],
        minusculas = ["q","w","e","r","t","y","u","i","o","p","a","s","d","f","g","h","j","k","l","z","x","c","v","b","n","m"],
        numeros = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9,],
        simbolos =  ["!", "@", "#", "$", "%", "&", "/", "(",")", "=", "?", "¿", "¡", ",", ".", "-", "_"]
    ];
    
const regexPattern = /((?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W]))/g;

const generarContraseña = () => {
    let cantidad = +getCantidadCaracteres();

    if (cantidad < 4) {
        alert('La cantidad de caracteres debe ser al menos 4.');
        return;
    }

    let password = generarHash(cantidad);
    mostrarPassword(password);
}

const getCantidadCaracteres = () => document.querySelector('#cantidadCaracteres').value;
const mostrarPassword = password => document.querySelector("#passwordOutput").value = password;
const makeCheck = (password, pattern) => pattern.test(password);

const generarHash = cantidad => {
    let password = [];
    let generada = '';
    while(!makeCheck(generada, regexPattern)){
        generada = '';
        password = [];
        for(let i = 0; i < cantidad; i ++){
            let primerPos = Math.floor(Math.random() * diccionarios.length);
            let caracter = diccionarios [primerPos] [Math.floor(Math.random()* diccionarios[primerPos].length)];
            password.push(caracter);
        }
    
        generada = password.join('');
    }
    return generada;
}
