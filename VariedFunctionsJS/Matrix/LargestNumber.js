function findMax(matrix) {
    let max = -Infinity;//inicializa a variável 'max' com o menor valor possível para garantir que qualquer número na matriz seja maior.
    for (let row of matrix) {
        for (let value of row) {
            if (value > max) max = value;//compara o valor atual com o valor máximo encontrado até agora e atualiza o máximo se necessário.
        }
    }
    return max;
}

console.log(findMax([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // 9

/*Essa função percorre cada linha da matriz e, em seguida, percorre cada valor dentro de cada linha, comparando-o com o valor máximo encontrado até o momento. A complexidade de tempo é O(m*n), onde m é o número de linhas e n é o número de colunas na matriz, pois cada elemento da matriz é processado uma única vez. A complexidade de espaço é O(1), pois a função utiliza apenas uma variável para armazenar o valor máximo, independentemente do tamanho da matriz.*/

function findMaxWithIJ(matrix) {
    let max = matrix[0][0];//inicializa a variável 'max' com o primeiro elemento da matriz para garantir que qualquer número na matriz seja comparado.
    for (i = 0; i < matrix.length; i++) {
        for (j = 0; j < matrix[i].length; j++) {
            if (matrix[i][j] > max) max = matrix[i][j];//compara o valor atual com o valor máximo encontrado até agora e atualiza o máximo se necessário.
        }
    }
    return max;
}
console.log(findMaxWithIJ([[1, 2, 3], [4, 5, 6], [7, 8, 5]])); // 9
/*Essa função é equivalente à primeira, mas utiliza índices para acessar os elementos da matriz. A complexidade de tempo é O(m*n), onde m é o número de linhas e n é o número de colunas na matriz, pois cada elemento da matriz é processado uma única vez. A complexidade de espaço é O(1), pois a função utiliza apenas uma variável para armazenar o valor máximo, independentemente do tamanho da matriz   .*/