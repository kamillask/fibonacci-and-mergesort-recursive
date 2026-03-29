function fibs(number){
    let result = [];

    for(let i=0; i<number; i++){
        if(i<2){
            result.push(i);
        } else{
            result.push(result[i-2]+result[i-1]);
        }
    }

    return result;
}

//console.log(fibs(1));

function fibsRec(number){
    if(number===0) return [];
    if(number===1) return [0];
    if(number===2) return [0,1];

    let result = fibsRec(number-1);
    //result = the sequence of one less(fibsrec(7) if doing fibsrec(8)). Next you push the 8th value, arraylength -1 and -2
    result.push(result[result.length-1]+result[result.length-2]);
    return result;
}

console.log(fibsRec(8));