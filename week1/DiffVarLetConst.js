var a =10;
let b= 20;
const c = 30;

console.log ("Declaration", a);
console.log ("------------");
console.log ("Value of a -", a);
console.log ("Value of b -", b);
console.log ("Value of c -", c);
console.log ("------------");

var a =40;
let bb= 50;
const cc = 60;

console.log ("ReDeclaration", a);
console.log ("------------");
console.log ("Value of a -", a);
console.log ("Value of bb -", bb);
console.log ("Value of cc -", cc);
console.log ("------------");

function global(){
    var x = 70;
    let y = 80;
    const z = 90;

    console.log ("------GLOBAL------");
    console.log ("------------");
    console.log ("Value of x -", x);
    console.log ("Value of y -", y);
    console.log ("Value of z -", z);
}
    //console.log ("Value of x -", x);
    global();

 //console.log ("Value of x -", x); //X IS NOT GLOBAL
  //  console.log ("Value of y -", y);
    //console.log ("Value of z -", z);

    console.log("----Block Scope----");
var Y=2;
function accessX(){
    if(true) {
        var X=1;
        
        console.log ("this is X", X)
        // console.log ("this is Y", Y) 

    }
}
accessX();

    console.log("----Hoisting----");
   // console.log ("this is ABC", ABC)

    var abc = 'ABC'
   // console.log ("this is DEF", DEF)

    let DEF = 'DEF'
      


