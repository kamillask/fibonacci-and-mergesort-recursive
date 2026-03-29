function mergeSort(arr) {
    if(arr.length<=1) return arr;
    let left_array = arr.slice(0, arr.length/2);
    let right_array = arr.slice(arr.length/2, arr.length);

    console.log("Left: " + left_array + " Right: " + right_array);

    
    left_array = mergeSort(left_array);
    right_array = mergeSort(right_array);
        
    return sort(left_array, right_array);
}

function sort(larr, rarr){
        let sortResult = [];
        let lindex = 0;
        let rindex = 0;
        while(lindex<larr.length && rindex<rarr.length){
            if(larr[lindex]<=rarr[rindex]){
                sortResult.push(larr[lindex]);
                lindex++;
            } else{
                sortResult.push(rarr[rindex]);
                rindex++;
            }
        }
        //these two loops are for adding the final elements when one array is done being itterated through
        while(lindex<larr.length){
            sortResult.push(larr[lindex]);
            lindex++;
        }
        while(rindex<rarr.length){
            sortResult.push(rarr[rindex]);
            rindex++;
        }
        return sortResult;
    }

let arr1 = [3, 2, 1, 13, 8, 5, 0, 1];
console.log(mergeSort(arr1));
