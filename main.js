
document.querySelectorAll(".button").forEach(function(item){
    item.onclick=function(event){document.querySelector("#demo").style.color=item.dataset.color;
        document.querySelector("#demo").style.textAlign=item.dataset.align
    }})




var x=document
document.querySelector("#form").addEventListener("submit",function(event){
var work =document.querySelector("#work").value;
var result=document.querySelector("#result");

var addlist=document.createElement("li");
addlist.innerHTML=work;
result.append(addlist);
event.preventDefault();

})
