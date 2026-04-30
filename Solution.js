function multiplyLargeNumbers(num1, num2) {
    // TODO: Implement function
    
    let result=[]
    for(let i=0;i<num1.length+num2.length;i++) {
        result.push(0)
    }
    for (let i = num1.length - 1; i >= 0; i--) {
      
        for (let j = num2.length - 1; j >= 0; j--) {
        // Your logic for each digit here
        let res1=num1[i] *num2[j]
        let res2=res1+result[i+j+1]
        let remainder = res2 %10
        let carry=Math.floor(res2/10)
        result[i+j+1]= remainder
        result[i+j] += carry 
        }
    }
    let x=0
    while(result[0]==0) {
        result.shift()
        x++
    }
    if(result.length==0) {
        result=[0]
    }
    console.log(result.join(""))
    return result.join("");  // placeholder
}

module.exports = { multiplyLargeNumbers };
