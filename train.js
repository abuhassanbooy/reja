// 21- DARS . NODEJS EVENT LOOP & CALLBACK FUNCTION . 
// * node js -- single thread + multy tasking . libuv engine yordam beradi====> thread pool : Thread #1 | Thread #2 | Thread #3 | Thread #4



// Callback functionlar :

// console.log("Jack Ma maslahatlari:") ;

// const list = [
//     "Yaxshi talaba boling " , //0-20 yoshgacha
//     "Togri boshliq tanlang va koproq xato qiling" , // 20-30 yoshgacha 
//     "Ozingizga ishlashni boshlang" , // 30-40 yoshgacha 
//     "Siz kuchli bolgan narsalarni qiling" , // 40-50 yoshgacha
//     "Yoshlarga investitsiya qiling" , // 50-60 yoshgacha
//     "Dam oling , endi foydasi yoq harakat qilishni ",  // 60 dan yuqori yoshda
// ] ;

// function maslahatBering(a, callback) {
//     if(typeof a !=="number") callback("Please , insert a number" , null) ;
//     else if (a <= 20) callback(null, list[0]) ;
//     else if (a>20 && a<=30) callback(null, list[1]) ;
//     else if (a>30 && a<=40) callback(null, list[2]) ;
//     else if (a>40 && a<=50) callback(null, list[3]) ;
//     else if (a>50 && a<=60) callback(null, list[4]) ;
//     // else {
//     //     callback(null , list[5]) ;
//     // }
//     else {
//         setTimeout(function(){
//             callback(null, list[5])                 
//         },6000)
//     }
// }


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

// console.log("buni chop etdi: 0")
// maslahatBering(67 , (err,data) => {      
//     if(err) console.log("ERROR", err) ;
//     console.log("Javobi:", data)              
// })

// console.log("buni chop etdi: 1")   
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



















// LESSON[22] ASYNCHRONOUS FUNCTIONS

console.log("Jack Ma maslahatlari:") ;

const list = [
    "Yaxshi talaba boling " , //0-20 yoshgacha
    "Togri boshliq tanlang va koproq xato qiling" , // 20-30 yoshgacha 
    "Ozingizga ishlashni boshlang" , // 30-40 yoshgacha 
    "Siz kuchli bolgan narsalarni qiling" , // 40-50 yoshgacha
    "Yoshlarga investitsiya qiling" , // 50-60 yoshgacha
    "Dam oling , endi foydasi yoq harakat qilishni ",  // 60 dan yuqori yoshda
] ;

async function maslahatBering(a) {          // endi bizga callback kerakmas 
    if(typeof a !=="number") throw new Error("Please , insert a number" ) ; 
    else if (a <= 20)  return list[0] ;            // javob kelganda faqat listni return qilamiz. 
    else if (a>20 && a<=30)  return list[1] ;
    else if (a>30 && a<=40)  return list[2]  ;
    else if (a>40 && a<=50)  return list[3]  ;
    else if (a>50 && a<=60)  return list[4]  ;
  
    else { // return list[5]          // 1) asychronousda setTimeout package ishlamaydi. 

        return new Promise ((resolve , reject ) =>{           // resolve = return ;   reject = throw new Error
            setTimeout(() =>{
                resolve(list[5])
            },5000)         
        })
    }
}


// //1) call :  then & catch bilan call qilish  : 
// console.log("Passed here 0")
// maslahatBering(25)                                  // agar bu yerda maslahatBering(30)| maslahatBering(40) ... ketma ket qoymoqchi bolsak : 
//                                                      //         .then((data) =>{ dan kyn then & catchni bersak boladi.            

// .then((data) =>{
//     console.log("Javob:", data)
// })
// .catch((err) => {
//     console.log("ERROR:", err) ;
// });
// console.log("Passed here 1")

/* consoleda quyidagicha chiqadi:
1) Jack Ma maslahatlari:
2) Passed here 0
3) Passed here 1
4) Javob: Togri boshliq tanlang va koproq xato qiling

* hech qanday settimeoutsiz ham funksiyamiz oxirida console bolyapti , chunki ASYNCRONOUS  synchronous functionlar toliq ishga
tushib bolgandan song ishga tushadi . Shuning uchun async function single threadni band qilmaydi. 


*/






// 2) call : async bilan call qilish : 

async function run() {
    let javob = await maslahatBering(10) ;
    console.log( javob)
    javob = await maslahatBering(70)                 // PROMISE ishlashi uchun , 60 dan yuqori qiymat beramiz. 
    console.log(javob) ;                            // yaxshi talaba bolingdan keyin 5000 kutadi va keyin console.qiladi. 
    javob = await maslahatBering(41)
    console.log(javob) ;
    javob = await maslahatBering(52)
    console.log(javob)
}
run();            // call qilishda ancha sodda va qisqa , then&catch dan kora 
