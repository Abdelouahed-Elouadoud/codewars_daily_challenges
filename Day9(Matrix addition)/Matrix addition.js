function matrixAddition(a, b){
    let N = a.length; 
    let result = [];

    for (let i = 0; i < N; i++) {
        let row = [];
        for (let j = 0; j < N; j++) {
            row.push(a[i][j] + b[i][j]);
        }
        result.push(row);
    }

    return result;
}

let A = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

let B = [
    [9, 8, 7],
    [6, 5, 4],
    [3, 2, 1]
];

console.log(matrixAddition(A, B));