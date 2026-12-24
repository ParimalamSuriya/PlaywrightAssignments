let myarr = [10, 20, 30, 20, 40, 10, 50];
for (let i = 0; i < myarr.length-1; i++) {
    console.log("This is My Array",myarr[i]);
}

let mysort = myarr.sort((a, b) => a - b);
 
console.log("My Sorted Array", mysort);

for (let i = 0; i < myarr.length-1; i++) {
   // console.log(myarr[i]);
     if (myarr[i] === myarr[i + 1]) {

        // 4. Print the duplicate element
        console.log("Duplicate array values",myarr[i]);
     }
}
