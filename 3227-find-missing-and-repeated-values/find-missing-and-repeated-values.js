/**
 * @param {number[][]} grid
 * @return {number[]}
 */




var findMissingAndRepeatedValues = function(grid) {
    let n = grid.length
    let len = n*n
    let repeated = -1
    let missing = -1
    let arr = new Array(len+ 1).fill(0)
    for(let i=0;i<n;i++){
        for(let j=0;j<n;j++){
            arr[grid[i][j]]++
        }
    }

    for(let i=1;i<len+1;i++){
        if(arr[i]==0){
            missing = i
        }
        else if(arr[i]===2){
            repeated=i
        }
    }
    return [repeated,missing]
};