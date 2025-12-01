function saudacao() {
return "Grunt funcionando perfeitamente!";
}


function somar(a, b) {
return a + b;
}


window.onload = function () {
console.log(saudacao());

var resultado = somar(10, 5);
console.log("10 + 5 = " + resultado);


document.body.innerHTML +=
    '<div style="padding: 20px; background: #e0e0e0; margin-top: 20px;">' +
    "JavaScript processado com Grunt!<br>" +
    "Resultado: 10 + 5 = " +
    resultado +
    "</div>";
};
