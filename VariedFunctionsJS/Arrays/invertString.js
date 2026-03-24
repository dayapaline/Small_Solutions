function inverterString(str) {
    var o = '';
    for (var i = str.length - 1; i >= 0; i--) {/*Percorre a string de trás para frente,
         iniciando no último índice (str.length - 1) e decrementando até chegar ao índice 0.*/
        o += str[i];// a cada iteração, o caractere atual (str[i]) é adicionado à variável 'o', que acumula a string invertida.
    }
    return o;//retorna a string invertida após o loop ser concluído.
}/*Essa função é eficiente para strings de tamanho moderado, mas pode ser menos eficiente para strings 
muito longas devido à necessidade de criar uma nova string a cada iteração. A complexidade de tempo é O(n), 
onde n é o comprimento da string.*/
console.log(inverterString("Socorram-me, subi no ônibus em Marrocos"));

function reverseString(str) {

    return str.split("").reverse().join("");//divide a string em um array de caracteres usando split(""), 
    // inverte a ordem dos elementos do array usando reverse() e, em seguida, junta os elementos de volta em 
    // uma string usando join("").
}/*recomendada para strings de qualquer tamanho, pois é mais concisa e eficiente do que a abordagem manual. 
A complexidade de tempo é O(n), onde n é o comprimento da string.*/
console.log(reverseString("hello world! No meio do caminho tinha uma pedra tinha uma pedra no meio do caminho tinha uma pedra no meio do caminho tinha uma pedra."));
/*Essa função é mais concisa e eficiente, pois utiliza métodos embutidos do JavaScript 
para inverter a string. A complexidade de tempo é O(n) para dividir a string em um array, O(n) para inverter 
o array e O(n) para juntar os elementos de volta em uma string, resultando em uma complexidade total de O(n).*/

function reverseString(str) {
    return (str === '') ? '' : reverseString(str.substr(1)) + str.charAt(0);/*Essa função utiliza recursão para 
    inverter a string. A função verifica se a string é vazia (str === ''), caso contrário, chama recursivamente 
    a função com a substring que começa a partir do segundo caractere (str.substr(1)) e adiciona o primeiro 
    caractere *(str.charAt(0)) ao final da string invertida retornada pela chamada recursiva. A complexidade 
    de tempo é O(n), onde n é o comprimento da string, devido à necessidade de percorrer toda a string para inverter 
    os caracteres. Essa abordagem pode ser menos eficiente para strings muito longas devido à sobrecarga de chamadas 
    recursivas e à criação de substrings em cada chamada.*/
}
console.log(reverseString("hello beninos"));