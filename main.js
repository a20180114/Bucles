for(i=1; i<=5; i++){
    document.writeln("Este es el paso: "+i+"<br>");
}

num = prompt("Ingresa el número");
for(i=1; i<=12; i++){
    document.writeln(num + " x "+i+" = "+num*i+"<br>");
}

for(i=2; i<100; i=i+2){
    document.writeln(i," ")
}
document.writeln("<br>"); 
for(i=1; i<100; i=i+2){
    document.writeln(i," ")
}
document.writeln("<br>");
for(i=10; i<100; i++){
    document.writeln(i," ");
}
document.writeln("<br>");
for(i=1; i<=50; i++){
    if(i % 2 == 0){
        document.writeln(i," Par<br>");
    }else{
        document.writeln(i," Impar<br>");
    }
}
multiplo = prompt("ingrese un múltiplo:")
for(i=1; i<20; i++){
    document.writeln(i*multiplo,"<br>");
}
document.writeln("<br>");
inferior = parseInt(prompt("Ingrese el límite inferior:"))
superior = parseInt(prompt("Ingrese en límite superior: "))
multiplo = parseInt(prompt("Ingrese el múltiplo: "))
for(i=inferior; i<=superior; i++){
    if(i % multiplo == 0){
        document.writeln(i," - ")
    }
}