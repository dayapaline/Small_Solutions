function ehPalindromo(str) {
    // 1. Converter para minúsculas e remover caracteres não alfanuméricos
    const stringLimpa = str.toLowerCase().replace(/[\W_]/g, '');

    // 2. Inverter a string
    const stringInvertida = stringLimpa.split('').reverse().join('');

    // 3. Comparar
    return stringLimpa === stringInvertida;//retorna true se a string limpa for igual à string invertida, 
    // indicando que é um palíndromo, ou false caso contrário. A complexidade de tempo é O(n) para limpar a string, 
    // O(n) para inverter a string e O(n) para comparar as strings, resultando em uma complexidade total de O(n). 
    // A complexidade de espaço é O(n) devido à criação de strings intermediárias durante o processo de limpeza e 
    // inversão.
}/*Essa função é eficiente para verificar se uma string é um palíndromo, pois utiliza métodos embutidos do JavaScript 
para limpar e inverter a string. A complexidade de tempo é O(n) para limpar a string, O(n) para inverter a string e 
O(n) para comparar as strings, resultando em uma complexidade total de O(n). 
A complexidade de espaço é O(n) devido à criação de strings intermediárias durante o processo de limpeza e inversão.*/

console.log(ehPalindromo("Arara")); // true
console.log(ehPalindromo("JavaScript")); // false
console.log(ehPalindromo("Socorram-me, subi no ônibus em Marrocos!")); // true


function palindrome(str) {
    var re = /[\W_]/g;
    str = str.toLowerCase().replace(re, '');//remover caracteres não alfanuméricos e converter a string para minúsculas, garantindo que a verificação de palíndromo seja feita apenas com os caracteres relevantes.
    var len = str.length;
    for (var i = 0; i < len / 2; i++) {/*percorre a string até a metade, comparando o caractere atual (str[i]) com 
        o caractere correspondente do final da string (str[len - 1 - i]). Se em algum momento os caracteres não 
        corresponderem, a função retorna false, indicando que a string não é um palíndromo. Se o loop for concluído 
        sem encontrar diferenças, a função retorna true, indicando que a string é um palíndromo.*/
        if (str[i] !== str[len - 1 - i]) {
            return false;
        }
    }
    return true;
}
console.log(palindrome("A man, a plan, a canal. Panama"));/*complexidade de tempo O(n) para limpar a string e 
   O(n/2) para verificar os caracteres, resultando em uma complexidade total de O(n). A complexidade de espaço é 
   O(n) devido à criação da string limpa.*/

/*A segunda função palindrome() é mais eficiente:

Aspecto	ehPalindromo	palindrome
Tempo	O(n)	O(n/2) ✅
Espaço	O(n) - múltiplas strings	O(n) - apenas string limpa ✅
Early exit	Não	Sim ✅
Operações	split + reverse + join	Loop simples ✅
Por que palindrome() é melhor:
 
Metade das iterações - loop vai até n/2 apenas
Sem array intermediário - ehPalindromo faz split('') que cria array
Sem string invertida - ehPalindromo cria string inteira ao contrário
Early exit - sai imediatamente ao encontrar diferença
Menos overhead - operações mais simples
Exemplo prático:
 
String "Arara" (5 chars):
ehPalindromo: cria array, inverte tudo, compara → 3 operações completas
palindrome: compara apenas 2 pares (posições 0-4 e 1-3) → 1 operação
A segunda é a abordagem otimizada que você deveria usar.*/