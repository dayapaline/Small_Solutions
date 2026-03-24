const numeros = [5, -5, -3, -5, -7, -8, 1, 9];

const somaPositivos = numeros.reduce((acumulador, atual) => {/*O método reduce é utilizado para iterar sobre os 
    elementos do array 'numeros' e acumular a soma dos números positivos. 
    A função de callback recebe dois parâmetros: 'acumulador', que armazena a soma acumulada até o momento, 
    e 'atual', que representa o elemento atual do array sendo processado. A função verifica se o número atual 
    é positivo (atual > 0) e, se for, adiciona seu valor ao acumulador. Caso contrário, o acumulador permanece 
    inalterado. O segundo argumento do reduce (0) é o valor inicial do acumulador, garantindo que a soma comece 
    a partir de zero.*/
    if (atual > 0) {
        return acumulador + atual;
    }
    return acumulador;
}, 0);

console.log(somaPositivos); // Resultado: 15 (5 + 1 + 9)
/*Essa função é eficiente para calcular a soma dos números positivos em um array, pois percorre o array apenas 
uma vez. A complexidade de tempo é O(n), onde n é o número de elementos no array, pois cada elemento é processado 
uma única vez. A complexidade de espaço é O(1), pois a função utiliza apenas um acumulador para armazenar a soma, 
independentemente do tamanho do array.*/

const num = [5, -5, -3, -5, -7, -8, 1, 9];

const somaPositives = numeros
    .filter(num => num > 0)
    .reduce((a, b) => a + b, 0);/*Essa abordagem utiliza o método filter para criar um novo array 
    contendo apenas os números positivos do array original, e em seguida, utiliza o método reduce 
    para somar os elementos desse novo array. A função de callback do filter verifica se cada número é 
    maior que zero, enquanto a função de callback do reduce soma os números positivos. O segundo argumento do 
    reduce (0) é o valor inicial da soma. Essa abordagem é eficiente para calcular a soma dos números positivos, 
    mas pode ser menos eficiente do que a abordagem anterior para arrays muito grandes, pois envolve a criação de 
    um array intermediário com os números positivos.*/

console.log(somaPositives); // complexidade de tempo O(n) para filtrar os números positivos e O(m) para 
// somar os números positivos, onde n é o número de elementos no array original e m é o número de elementos no 
// array filtrado. A complexidade de espaço é O(m), pois é necessário armazenar o array filtrado com os números 
// positivos.

function somarPositivos(arr) {
    return arr.reduce((sum, num) => (num > 0 ? sum + num : sum), 0);//Essa função utiliza o método reduce para iterar 
    // sobre os elementos do array 'arr' e acumular a soma dos números positivos. A função de callback recebe 
    // dois parâmetros: 'sum', que armazena a soma acumulada até o momento, e 'num', que representa o elemento 
    // atual do array sendo processado. A função verifica se o número atual é positivo (num > 0) e, se for, 
    // adiciona seu valor à soma acumulada. Caso contrário, a soma permanece inalterada. O segundo argumento do 
    // reduce (0) é o valor inicial da soma, garantindo que a soma comece a partir de zero.
}

console.log(somarPositivos([1, -4, 7, 12])); // 20
/*Essa função é eficiente para calcular a soma dos números positivos em um array, pois percorre o array apenas 
uma vez. A complexidade de tempo é O(n), onde n é o número de elementos no array, pois cada elemento é processado 
uma única vez. A complexidade de espaço é O(1), pois a função utiliza apenas um acumulador para armazenar a soma, 
independentemente do tamanho do array.*/


/*
A primeira e a terceira são equivalentes e mais eficientes:

Abordagem	Tempo	Espaço	Passagens
1ª - reduce simples	O(n)	O(1)	1 ✅
3ª - função somarPositivos	O(n)	O(1)	1 ✅
2ª - filter + reduce	O(n)	O(m)	2 ❌
A segunda abordagem é menos eficiente devido à necessidade de criar um array intermediário com os números positivos, 
o que aumenta a complexidade de espaço para O(m), onde m é o número de elementos positivos no array. 
Além disso, essa abordagem envolve duas passagens pelo array (uma para filtrar e outra para reduzir), 
enquanto as outras abordagens realizam a soma em uma única passagem. Portanto, as abordagens 1 e 3 são mais 
eficientes em termos de tempo e espaço.*/