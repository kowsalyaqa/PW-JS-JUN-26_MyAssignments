let genderType = "female";
function printGender() {
   
    let color = "brown";
    
    if (genderType.startsWith("female")) {
        var age = 30; 
        let color = "pink"; 
        console.log("color inside block scope:", color); 
    }
    
    console.log("color (function-scoped let):", color); 
    console.log("age (declared with var):", age);      
}

printGender();

console.log("\n Global Scope ");
console.log("genderType (global):", genderType); 

console.log("Changing genderType to male");

genderType = "male";

printGender();