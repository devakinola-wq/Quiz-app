function showAlert(msg,className){
    alertmsg.innerText =msg
    alertmsg.className =className
}

let found = false
 let allUser = JSON.parse(localStorage.getItem("myusers"))
 console.log(allUser)
const signIn=()=>{
    if(!emAil.value || !paSs.value){
            showAlert("please fill your up Details 😊😂",'alert alert-danger mt-3 text-center w-100  m-auto')
            setTimeout(()=>{
              showAlert("","")
          },3000)
    } else{
        allUser.map((user,i)=>{
            if (user.email ==emAil.value && user.password==paSs.value) {
                console.log(user)
                localStorage.setItem("newcur",i)
                found = true
                window.location.href="dashboard.html" 
            }
        })
        if(found==false){
           showAlert("incrediential Details 😊😂",'alert alert-danger mt-3 text-center w-100  m-auto')
            setTimeout(()=>{
              showAlert("","")
          },3000)
        } else if(found==true){
            alert("login successfully");
            
        }
    }
}


