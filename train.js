/*
TASK D

Ikkita parametra ega function tuzing, va functioning berilgan birinchi va ikkinchi parametr qiymatlari o'zaro to'liq mos kelsa true qiymat qaytarsin.

Masalan: checkContent("mitgroup", "gmtiprou") return true
*/
function checkContent(a,b) {
  if(a.length!==b.length ){
  return false ;
}
 const birinchi = a.split().sort().join()
 const ikkinchi = b.split().sort().join()

  return a.length===b.length ;

 }

 //call : 
 console.log(checkContent("mitgroup", "gmtiprou") )

  console.log(checkContent("flexygrupo", "gmtiprou") )
 