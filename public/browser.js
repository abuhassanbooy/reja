// const { response } = require("express"); // bu toxtatib qoladi 

//const  { response }  = require("./app");

console.log("Fronted js ishga tushdi. ")

function itemTemplate(item){
   return `<li
    class="list-group-item list-group-item-info d-flex align-items-center justify-content-between"
  >
    <span class="item-text">${item.reja}</span>
    <div>
      <button
        data-id="${item._id}"
        class="edit-me btn btn-secondary btn-sm mr-1"
      >
        Ozgartirish
      </button>
      <button data-id="${item._id}" class="delete-me btn btn-danger btn-sm">Ochirish</button>
    </div>
  </li>` 
}
let createField = document.getElementById('create-field');
 
document.getElementById('create-form').addEventListener('submit',function(e){
    e.preventDefault();

    axios.post('/create-item',{reja: createField.value })
    .then((response)=>{
        document.getElementById('item-list')
        .insertAdjacentHTML('beforeend', itemTemplate(response.data)) ;

        createField.value = '';
        createField.focus() ;
    })
    .catch((err)=>{
        console.log('Iltimos qaytadan harakat qiling ....')
    }) ;
})





document.addEventListener('click', function(e){
  console.log(e) ;
  // delete : 
if (e.target.classList.contains('delete-me')) {
  // if(confirm('Aniq ochimqochimsiz ?')) {
  //   alert('Yes deb jabovi berildi') ;
  //   else{
  //     alert('No deb javob berildi. ')
  //   }
  // }
  axios.post('/delete-item',{id: e.target.getAttribute('data-id')})
  .then((response) => {
    console.log(response.data)
    alert('aniq shuni ochirmoqchimisiz ?  ')
    e.target.parentElement.parentElement.remove()
  })
  .catch((err)=>{
    
    console.log('iltimos qaytadan urinib koring . ')
  })
} 
  // edit :
if (e.target.classList.contains('edit-me')) {
  // let userInput = prompt("Ozgartirish kiriting : ", 'hohlagan gap') ;
  let userInput = prompt("Ozgartirish kiriting : ", e.target.parentElement.parentElement.querySelector('.item-text').innerHTML) ;
  if(userInput){
    // console.log(userInput)
    axios.post('/edit-item',{id: e.target.getAttribute('data-id'),new_input: userInput,
    })
    .then((response)=>{
      console.log(response.data) ;
      //e.target.parentElement.parentElement.querySelector('.item-text').innerHTML = userInput ;
        e.target.parentElement.parentElement.querySelector('.item-text').innerHTML = userInput ;
    })
    .catch((err)=>{
      console.log('Yana bir marta urinib koring ')
      
    })
  }
}
})

document.getElementById('clean-all').addEventListener('click',function(){
  axios.post('/delete-all',{delete_all: true}).then(response =>{
    alert(response.data.state); //84-qator



    // // reload qilish :
    document.location.reload();
  })
})



