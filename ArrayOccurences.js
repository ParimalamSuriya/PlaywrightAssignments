const nums = [10, 20, 30, 20, 40, 10, 50]

const k =10 //find 10 in the array list

let  count = 0;

for( let i=0; i<nums.length; i++) {

    if(nums[i]==k) {
        count++;
    
    }
}

console.log("Value ",k, " occurance is", count);
