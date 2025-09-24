//Object destructuring : to extrcat multiple  property from an object - 
// thats the main advantage
//  rather than using obj.a or obj.b which get the value of only one property at a time
const obj={a:1,b:2,c:3}
const{c}=obj; //here we are extracting property c from the obj
console.log(c); //3 and  'c' is available as an independent variable
const b =obj.b;
console.log(b); //2

const obj2 ={n:1, m:2,o:3,p:4}
const{n,o} =obj2;
console.log(n,o);// 1  3