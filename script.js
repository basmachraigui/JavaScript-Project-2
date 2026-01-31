
function inverserChaine(str) {
  return str.split('').reverse().join('');
}
console.log(inverserChaine("bonjour"));

function compterCaracteres(str) {
  return str.length;
}
console.log(compterCaracteres("bonjour à tous"));

function majuscule(str) {
  return str
    .split(' ')
    .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1).toLowerCase())
    .join(' ');
}
console.log(majuscule("bonjour à tous"));


function Max(tableau) {
    var max = tableau[0];
    for (var i = 1; i < tableau.length; i++) {
        if (tableau[i] > max) {
            max = tableau[i];
        }
    }
    return max;
}

function Min(tableau) {
    var min = tableau[0];
    for (var i = 1; i < tableau.length; i++) {
        if (tableau[i] < min) {
            min = tableau[i];
        }
    }
    return min;
}

var nombres = [4, 7, 1, 9, 2];
console.log(Max(nombres)); 
console.log(Min(nombres)); 


function somme(tableau) {
    var somme = 0;
    for (var i = 0; i < tableau.length; i++) {
        somme += tableau[i];
    }
    return somme;
}

var nombre = [3, 5, 7, 2];
console.log(somme(nombre)); 



