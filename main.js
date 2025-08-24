
var text = ["“You only live once, but if you do it right, once is enough.”","“Be yourself; everyone else is already taken.”","“So many books, so little time.”" , "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”" , "“A room without books is like a body without a soul.”"];
var Names = ["Mae West" , "Oscar Wilde" , " Frank Zappa" , " Albert Einstein" , "Marcus Tullius Cicero"];

let index = 0

function generateQuotes(){
   
    index = (index +1)% text.length;
   console.log(document.getElementById("parg").innerText = text[index]);
    console.log(document.getElementById("author").innerText = Names[index]);
   
   
    
}