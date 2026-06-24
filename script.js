document.getElementById("buttonbtn").addEventListener("click", function(){
    //console.log("hello-world");
    const Temperature=parseInt(document.getElementById("tempeture").value);
    //console.log(Temperature);
    const conversionType=document.getElementById("conversionType").value;
     //console.log(conversionType);
    const result=document.querySelector("#ok");
    result.innerHTML="";
    if(isNaN( Temperature)){
         result.innerHTML="Please Enter a Valid Number";
         return;
    }
    
    let convertedTemperature;
    if(conversionType=="Fahrenheit"){
       convertedTemperature=1.8*Temperature +32;
       result.innerHTML=` ${Temperature} C° In Fahrenheit is : ${convertedTemperature} F°`;
    }
      //C = (°F − 32) × 5/9
    if(conversionType==="Celsius"){
        convertedTemperature=(Temperature -32)*9/5;
         result.innerHTML=` ${Temperature} F° In Celsius is : ${convertedTemperature} C°`;
    }

})