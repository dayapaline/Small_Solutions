
const numeros = [2, 5, 6, 8, 5, 1, 4, 6, 2, 8, 5, 6];

function removeDuplicates(arr) {
    return [...new Set(arr)];/*complexidade de tempo O(n), onde n é o número de elementos no array, pois cada elemento é processado uma única vez para ser adicionado ao Set. A complexidade de espaço é O(n) no pior caso, 
    quando todos os elementos do array são únicos, pois o Set precisará armazenar todos os elementos. No entanto, se houver 
    muitas duplicatas, a complexidade de espaço pode ser menor, dependendo do número de elementos únicos presentes no array.*/
}
console.log(removeDuplicates(numeros));/*Essa função é eficiente para remover duplicatas de um array, pois utiliza a estrutura de dados Set, que armazena apenas valores únicos. A complexidade de tempo é O(n), onde n é o número de elementos no array, 
pois cada elemento é processado uma única vez para ser adicionado ao Set. A complexidade de espaço é O(n) no pior caso, 
quando todos os elementos do array são únicos, pois o Set precisará armazenar todos os elementos. No entanto, se houver 
muitas duplicatas, a complexidade de espaço pode ser menor, dependendo do número de elementos únicos presentes no array.*/

function removeDuplicates(arr) {
    const unique = [];
    for (const item of arr) {
        if (!unique.includes(item)) {
            unique.push(item);
        }
    }
    return unique;
}/*Essa função percorre o array original e utiliza um array auxiliar 'unique' para armazenar os elementos únicos. 
A função verifica se cada elemento do array original já está presente no array 'unique' usando o método includes. 
Se o elemento não estiver presente, ele é adicionado ao array 'unique'. A complexidade de tempo é O(n^2) no pior caso, 
pois para cada elemento do array original, o método includes percorre o array 'unique' para verificar se o elemento já 
existe. A complexidade de espaço é O(n) no pior caso, quando todos os elementos do array original são únicos, pois o 
array 'unique' precisará armazenar todos os elementos. No entanto, se houver muitas duplicatas, a complexidade de espaço 
pode ser menor, dependendo do número de elementos únicos presentes no array.*/

console.log(removeDuplicates(numeros));/*complexidade de tempo O(n^2) no pior caso, pois para cada 
elemento do array original, o método includes percorre o array 'unique' para verificar se o elemento já existe. 
A complexidade de espaço é O(n) no pior caso, quando todos os elementos do array original são únicos, 
pois o array 'unique' precisará armazenar todos os elementos. No entanto, se houver muitas duplicatas, 
a complexidade de espaço pode ser menor, dependendo do número de elementos únicos presentes no array.*/


/*A primeira função é muito mais eficiente:

Função	Tempo	Espaço	Método
1ª - Set	O(n) ✅	O(n)	Spread operator com Set
2ª - Array + includes	O(n²) ❌	O(n)	Loop com includes()
Por que a primeira é melhor:

O(n) vs O(n²) - diferença ENORME!

Set: processa cada elemento 1 vez
Array: para cada elemento, faz busca linear no array (includes)
Exemplo prático com 12 elementos:

Set: ~12 operações
Array: até ~12 + 11 + 10... = 78 operações!
Set é otimizado para verificação de unicidade (O(1) por item)

Use SEMPRE a primeira abordagem:

A segunda é significativamente mais lenta, especialmente em arrays grandes. Evite usar includes() dentro de loops.*/