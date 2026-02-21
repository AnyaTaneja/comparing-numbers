function compare()
{
    var num1= Number(document.getElementById("num1").value);
    var num2= Number(document.getElementById("num2").value);
    var num3=Number(document.getElementById("num3").value);
    if (num1>num2 && num1>num3){
            document.getElementById("display").innerHTML=num1+ "is the greatest";
    }
    else if (num2>num1 && num2>num3) {
            document.getElementById("display").innerHTML=num2+" is the greatest";
    }
    else if(num3>num1 && num3>num2){
            document.getElementById("display").innerHTML=num3+" is the greatest";
    }

}