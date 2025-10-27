// Function statement
function greet(){
    console.log("greet.")
}
greet()

//function are first clas
function logGreeting(fn){
    fn();
}

logGreeting(greet)

// function expression
const fn = function(){
    console.log("Function expression");
}
fn();

// use the function expression on the fly
logGreeting(function(){
    console.log("Function expression");
})
