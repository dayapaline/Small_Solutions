function countElementsMatrix(matrix, target) {
    let count = 0;
    for (let row of matrix) {
        for (let value of row) {
            if (value === target) {
                count++;
            }
        }
    }
    return count;
}

console.log(countElementsMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 5)); // Output: 1
/*Essa função percorre cada linha da matriz e, em seguida, cada valor dentro de cada linha. Se o valor for igual ao 
alvo (target), o contador é incrementado. No final, a função retorna o número total de vezes que o alvo aparece na matriz. A complexidade de tempo é O(n*m), onde n é o número de linhas e m é o número de colunas na matriz, 
pois cada elemento da matriz é verificado uma vez. A complexidade de espaço é O(1), pois a função utiliza apenas 
uma variável para contar as ocorrências, independentemente do tamanho da matriz.*/

function countElementsMatrixWithIndices(matrix, target) {
    let count = 0;
    for (i = 0; i < matrix.length; i++) {
        for (j = 0; j < matrix[i].length; j++) {
            if (matrix[i][j] === target) {
                count++;
            }
        }
    }
    return count;
}
console.log(countElementsMatrixWithIndices([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 5)); // Output: 1
/*Essa função é semelhante à anterior, mas utiliza índices para acessar os elementos da matriz. A lógica é a mesma: 
percorrer cada linha e cada valor dentro de cada linha, incrementando o contador quando o valor for igual ao alvo. 
A complexidade de tempo e espaço é a mesma que a função anterior: O(n*m) para tempo e O(1) para espaço.*/
