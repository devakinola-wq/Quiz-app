// **showAlert begin **
function showAlert(msg,className){
    alertmsg.innerText =msg
    alertmsg.className =className
}
//  **showAlert end **


let idme = Math.floor(Math.random() *1000)
console.log("0" + idme);

  //  allUser  = JSON.parse(localStorage.getItem("myusers"))
  let allUser = []
if (localStorage.myusers) {
    let ollData = JSON.parse(localStorage.getItem("myusers"))
    allUser = ollData
}
let found = false
let found2 =false

// ** function siGNup begin **

const  siGNup=()=>{

  //  ** message Array **
  let mes = {
       html:"",
       css:"",
       js:"",
       phython:"",
       cpp:"",
       php:""
    }

    if(!fIr.value || !Use.value||!eMail.value||!paSS.value ){
        showAlert("please fill your Details 😊😂",'alert alert-danger mt-3 text-center w-100  m-auto')
        setTimeout(()=>{
          showAlert("","")
      },3000)
} else if (paSS.value !== rps.value) {
   showAlert("Password Doesn't match 😊😂",'alert alert-danger mt-3 text-center w-100  m-auto')
        setTimeout(()=>{
          showAlert("","")
      },3000)
} else if(paSS.value.length < 7 ){
    showAlert("Your Password must atleast 7 😊😂",'alert alert-danger mt-3 text-center w-100  m-auto')
        setTimeout(()=>{
          showAlert("","")
      },5000)
}
  else{
    allUser.map((user,i)=>{
            if ( user.Username==Use.value) {
                console.log(user);
                found = true
            }else if(user.email==eMail.value){
              found2 =true
        }
        })

        if(found==true || found2 == true){
                showAlert("Username  has been taken or Email has already been register😊😂",'alert alert-danger mt-3 text-center w-100  m-auto')
        setTimeout(()=>{
          showAlert("","")
      },3000)
        } 
  
         else {
              var user = {
         fulltname: fIr.value ,
         Username:Use.value,
         email:eMail.value,
         password:paSS.value,
         Quizes: [],
         ProfileImage: "",
         diamond: 0,
         ID:"0" + idme
}
    allUser.push(user); 
    localStorage.setItem("myusers",JSON.stringify(allUser))
    alert("successfully Sign up 👍👍✔✔")
    window.location.href="signIn.html"
    console.log(allUser)
    fIr.value  = ""
    Use.value= ""
    eMail.value= ""
    paSS.value= ""
    rps.value= ""
  
              
        }
    }
        
      console.log(found)
console.log(found2)
}
// else if(found2 = true){
//           showAlert("This Email has register Already try to Login",'alert alert-danger mt-3 text-center w-50  m-auto')
//         setTimeout(()=>{
//           showAlert("","")
//       },3000)
//         }
    //   showAlert("successfully Sign up 👍👍✔✔",'alert alert-success mt-3 text-center w- m100-auto')
//   setTimeout(()=>{
//     showAlert("","")
// },3000)
// ** function signIn **