
function verificarParImpar(num) {
     return num % 2 === 0 ? "Par" : "Ímpar";//A função utiliza o operador ternário para verificar se o número 
     // é par ou ímpar. O operador ternário é uma forma concisa de escrever uma expressão condicional. 
     // Ele avalia a condição (num % 2 === 0) e retorna "Par" se a condição for verdadeira, ou "Ímpar" 
     // se a condição for falsa.
}/*Essa função é eficiente para verificar se um número é par ou ímpar, pois utiliza uma operação de módulo
 para determinar a paridade do número. A complexidade de tempo é O(1), pois a operação de módulo é uma 
 operação constante, independentemente do valor do número.*/
console.log(verificarParImpar(5));

function verificarParImpar(num) {
     return (num & 1) === 0 ? "Par" : "Ímpar";
}/*Essa função utiliza o operador bitwise AND (&) para verificar se o número é par ou ímpar. O operador 
bitwise AND compara os bits do número com o valor 1 (que tem apenas o bit menos significativo definido) e retorna 
0 se o número for par (ou seja, se o bit menos significativo for 0) ou 1 se o número for ímpar (se o bit 
menos significativo for 1). A complexidade de tempo é O(1), pois a operação bitwise AND é uma operação constante.*/
console.log(verificarParImpar(10));