/*
A-TASK: 

Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
MASALAN countLetter("e", "engineer") 3ni return qiladi.


*/

// MASALANI YECHIMI : 
function countLetter (Letter , Word) {
    let count = 0;
     for (let i = 0; i < Word.length; i++) {
   
        if ( Word[i] === Letter ) {
            count ++ ;
        }
  
}
return count ;
}

console.log("Masalani Yechimi : ", countLetter("e","engineer"));

