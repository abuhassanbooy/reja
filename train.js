/*
B-TASK: 



Shunday, function tuzingki, bu function yagona parametrga ega bo'lib
string tarkibidagi sonlar miqdorini qaytarsin


Masalan: countDigits("ad2a54y79wet0sfgb9")
Yuqoridagi string tarkibida 7 dona raqam qatnashganligi uchun, natija 7 qaytadi
*/

function countDigits (srt) {
   //  let i = 0;
    let count = 0;
    for( let i = 0; i < srt.length ; i++){
         if(srt[i]>="0" && srt[i]<="9") {
        count ++ ;
       
    }
    } 
     return count ;
   
}


console.log(countDigits("ad2a54y79wet0sfgb9"))

