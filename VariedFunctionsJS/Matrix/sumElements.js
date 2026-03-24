function sumMatrix(matrix) {
    let sum = 0;
    for (let row of matrix) {
        for (let value of row) {
            sum += value;//a cada iteração, o valor atual é adicionado à variável 'sum', que acumula a soma total dos elementos da matriz.
        }
    }
    return sum;
}

console.log(sumMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // 45
/*Essa função percorre cada linha da matriz e, em seguida, percorre cada valor dentro de cada linha, acumulando a soma dos valores. A complexidade de tempo é O(m*n), onde m é o número de linhas e n é o número de colunas na matriz, pois cada elemento da matriz é processado uma única vez. A complexidade de espaço é O(1), pois a função utiliza apenas uma variável para armazenar a soma, independentemente do tamanho da matriz.*/

function sumMatrixWithIJ(matrix){
    let sum=0;
    for(i=0; i<matrix.length; i++){
        for(j=0; j<matrix[i].length; j++){
            sum+=matrix[i][j];//a cada iteração, o valor atual é adicionado à variável 'sum', que acumula a soma total dos elementos da matriz.
        }
    }
    return sum;
}
console.log(sumMatrixWithIJ([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // 45
/*Essa função é equivalente à primeira, mas utiliza índices para acessar os elementos da matriz. A complexidade de tempo é O(m*n), onde m é o número de linhas e n é o número de colunas na matriz, pois cada elemento da matriz é processado uma única vez. A complexidade de espaço é O(1), pois a função utiliza apenas uma variável para armazenar a soma, independentemente do tamanho da matriz.*/

function sumMatrixWithReduce(matrix) {
    return matrix.reduce((acc, row) => acc + row.reduce((rowAcc, value) => rowAcc + value, 0), 0);
}//Essa função utiliza o método reduce para iterar sobre as linhas da matriz e, em seguida, utiliza outro reduce para iterar sobre os valores de cada linha. A função de callback do primeiro reduce acumula a soma total das linhas, enquanto a função de callback do segundo reduce acumula a soma dos valores de cada linha. O segundo argumento do reduce (0) é o valor inicial da soma, garantindo que a soma comece a partir de zero. A complexidade de tempo é O(m*n), onde m é o número de linhas e n é o número de colunas na matriz, pois cada elemento da matriz é processado uma única vez. A complexidade de espaço é O(1), pois a função utiliza apenas variáveis para armazenar as somas, independentemente do tamanho da matriz.
console.log(sumMatrixWithReduce([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // 45
/*Essa função é mais concisa e aproveita os métodos embutidos do JavaScript para calcular a soma dos elementos da matriz. A complexidade de tempo é O(m*n), onde m é o número de linhas e n é o número de colunas na matriz, pois cada elemento da matriz é processado uma única vez. A complexidade de espaço é O(1), pois a função utiliza apenas variáveis para armazenar as somas, independentemente do tamanho da matriz.*/