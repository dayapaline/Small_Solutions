let array = [9, 5, 7, 2, 8];
let max = array[0];
for (let i = 1; i < array.length; i++) {//percorre o array a partir do segundo elemento 
    if (array[i] > max) max = array[i];/*compara o elemento atual com o valor máximo encontrado até agora
    e atualiza o máximo se necessário, na primeira iteração, compara o segundo elemento  com o primeiro
    elemento  e mantém o máximo . */
}//eficiente para arrays pequenos, mas pode ser menos eficiente para arrays grandes devido à necessidade de 
// percorrer todo o array.
console.log(max);//complexidade de tempo O(n) para percorrer o array e encontrar o maior número,

const numeros = [10, 5, 8, 382, 123, 44];//declaração de um array de números
const maior = Math.max(...numeros);//utiliza o operador spread para passar os elementos do array 
// como argumentos para a função Math.max, que retorna o maior valor entre eles
console.log(maior);//complexidade de tempo O(n) para percorrer o array e encontrar o maior número,
//  onde n é o número de elementos no array.

/*Essa abordagem é mais concisa e eficiente, pois aproveita a funcionalidade embutida do JavaScript para
 encontrar o maior número em um array. Porem para arrays muito grandes, pode haver limitações de desempenho ou
 de memória.*/

const bigArray = array.reduce((a, b) => Math.max(a, b));/*utiliza o método reduce para iterar sobre os elementos 
do array e aplicar a função Math.max, eficiente para arrays grandes, pois evita a necessidade de criar um array 
intermediário como no caso do operador spread.*/
console.log(bigArray);//complexidade de tempo O(n) para percorrer o array e 
//encontrar o maior número,