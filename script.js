function operar(operacion) {
    const valor1 = document.getElementById("num1").value;
    const valor2 = document.getElementById("num2").value;
    
    let n1 = parseFloat(valor1);
    let n2 = parseFloat(valor2);
    let resultado = 0;

    if (isNaN(n1)) {
        document.getElementById("resultado").innerText = "Error: Falta Num 1";
        return;
    }

    switch (operacion) {
        case '+':
            if (isNaN(n2)) { mostrarError(); return; }
            resultado = n1 + n2;
            break;
            
        case '-':
            if (isNaN(n2)) { mostrarError(); return; }
            resultado = n1 - n2;
            break;
            
        case '*':
            if (isNaN(n2)) { mostrarError(); return; }
            resultado = n1 * n2;
            break;
            
        case '/':
            if (isNaN(n2)) { mostrarError(); return; }
            if (n2 === 0) {
                document.getElementById("resultado").innerText = "No se puede ÷ entre 0";
                return;
            }
            resultado = n1 / n2;
            break;
            
        case '^':
            if (isNaN(n2)) { mostrarError(); return; }
            resultado = Math.pow(n1, n2);
            break;
            
        case 'sqrt':
            if (n1 < 0) {
                document.getElementById("resultado").innerText = "Error: Raíz negativa";
                return;
            }
            resultado = Math.sqrt(n1);
            break;
            
        default:
            resultado = "Operación no válida";
    }

    if (Number.isInteger(resultado)) {
        document.getElementById("resultado").innerText = resultado;
    } else {
        document.getElementById("resultado").innerText = resultado.toFixed(4);
    }
}

function mostrarError() {
    document.getElementById("resultado").innerText = "Error: Falta Num 2";
}

function limpiar() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("resultado").innerText = "0";
}