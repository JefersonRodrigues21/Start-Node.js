const lista =  ['banana', 'morango', 'abacaxi'];  // array de frutas

function adicionarFruta(fruta) {  // função para adicionar uma fruta à lista
    lista.push(fruta);    // adiciona a fruta ao final da lista
}

function imprimirLista() {  // função para imprimir todos os itens da lista     
    lista.forEach((fruta) => { // percorre cada item da lista e executa a função para cada item
        console.log(fruta);
    });
}

function removerFruta(fruta) {  // função para remover uma fruta da lista
    const index = lista.findIndex((item) => item === fruta); // encontra o índice da fruta na lista

    lista.splice(index, 1); // remove a fruta da lista usando o índice encontrado

}

adicionarFruta('laranja');

removerFruta('morango');

imprimirLista();