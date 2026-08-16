const lista =  ['banana', 'morango', 'abacaxi'];

function adicionarFruta(fruta) {  
    lista.push(fruta);    
}

function imprimirLista() {
    lista.forEach((fruta) => { // percorre cada item da lista e executa a função para cada item
        console.log(fruta);
    });
}

adicionarFruta('laranja');

imprimirLista();