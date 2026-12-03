// 21- DARS . NODEJS EVENT LOOP & CALLBACK FUNCTION . 
// * node js -- single thread + multy tasking . libuv engine yordam beradi====> thread pool : Thread #1 | Thread #2 | Thread #3 | Thread #4








// Callback functionlar :

console.log("Jack Ma maslahatlari:") ;

const list = [
    "Yaxshi talaba boling " , //0-20 yoshgacha
    "Togri boshliq tanlang va koproq xato qiling" , // 20-30 yoshgacha 
    "Ozingizga ishlashni boshlang" , // 30-40 yoshgacha 
    "Siz kuchli bolgan narsalarni qiling" , // 40-50 yoshgacha
    "Yoshlarga investitsiya qiling" , // 50-60 yoshgacha
    "Dam oling , endi foydasi yoq harakat qilishni ",  // 60 dan yuqori yoshda
] ;

function maslahatBering(a, callback) {
    if(typeof a !=="number") callback("Please , insert a number" , null) ;
    else if (a <= 20) callback(null, list[0]) ;
    else if (a>20 && a<=30) callback(null, list[1]) ;
    else if (a>30 && a<=40) callback(null, list[2]) ;
    else if (a>40 && a<=50) callback(null, list[3]) ;
    else if (a>50 && a<=60) callback(null, list[4]) ;
    // else {
    //     callback(null , list[5]) ;
    // }
    else {
        setTimeout(function(){
            callback(null, list[5])                 
        },6000)
    }
}


// call : 
// maslahatBering(10 , (err,data) => {
//     if(err) console.log("ERROR", err) ;
//     console.log("Javobi:", data)
// })


// maslahatBering(30 , (err,data) => {
//     if(err) console.log("ERROR", err) ;
//     console.log("Javobi:", data)
// })

// maslahatBering(50 , (err,data) => {              // va hokazo sun qoyib ketaveramiz. 
//     if(err) console.log("ERROR", err) ;
//     console.log("Javobi:", data)
// })


// maslahatBering("10" , (err,data) => {        // string berib kordik ... 
//     if(err) console.log("ERROR", err) ;
//     console.log("Javobi:", data)              
// })








// LOOPLAR : 

console.log("buni chop etdi: 0")
maslahatBering(67 , (err,data) => {      
    if(err) console.log("ERROR", err) ;
    console.log("Javobi:", data)              
})

console.log("buni chop etdi: 1")   
/*.  JAVOBI : 
 Jack Ma maslahatlari:
1-) buni chop etdi: 0         
2-) Javobi: Dam oling , endi foydasi yoq harakat qilishni 
3-) buni chop etdi: 1                 

*/ 


/*  SETIMEOUT PACKAGE BILAN ISHLASAK : 
Jack Ma maslahatlari:
1-)buni chop etdi: 0
2-)buni chop etdi: 1
3-)Javobi: Dam oling , endi foydasi yoq harakat qilishni
*/
