let his = []
let alluser = JSON.parse(localStorage.getItem("myusers"))
let cur = localStorage.getItem("newcur");
his = alluser[cur]
console.log(his)
let found = false

function showAlert(msg,className){
    alertmsg.innerText =msg
    alertmsg.className =className
}
function closeprofilepop(){
 profilepop.classList.remove("open-profilepop")
}
function openproimage() {
    profilepop.classList.add("open-profilepop")
}
function saveImage() {
    const fileInput = document.getElementById('imageInput');
    const file = fileInput.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function(e) {
            // e.target.result contains the Base64 data URL
            const imageDataUrl = e.target.result;

            try {
                // Save the data URL to localStorage
                alluser[cur].ProfileImage = imageDataUrl
                localStorage.setItem("myusers",JSON.stringify(alluser))
                // localStorage.setItem('savedImage', imageDataUrl);
                alert('Image saved to localStorage!');
                profilepop.classList.remove("open-profilepop")
                displayImage();
            } catch (error) {
                if (error.name === 'QuotaExceededError') {
                    alert('Error: LocalStorage quota exceeded. Image might be too large.');
                } else {
                    alert('An error occurred while saving the image: ' + error.message);
                }
            }
        };

        reader.onerror = function(error) {
            console.error('Error reading file: ', error);
            alert('Error reading file.');
        };

        // Read the file as a Data URL (Base64 string)
        reader.readAsDataURL(file);
    } else {
        alert('Please select an image file.');
    }
}

// Function to retrieve and display the image from localStorage
function displayImage() {
    const storedImageData = localStorage.getItem('savedImage');
    const imageElement = document.getElementById('storedImage');
    let Profile = alluser[cur].ProfileImage

    if (storedImageData) {
        // Set the src attribute to the stored Base64 data URL
        imageElement.src = Profile;
    } else {
        imageElement.src = ''; // Clear image source if nothing is stored
    }
}

// Call displayImage on page load to show any previously saved image
window.onload = displayImage;
username.innerHTML = his.Username


// cuserin.innerHTML = `    <h3> fullname :${his.fulltname}</h3> 
//     <h3>Username :${his.Username}</h3>
//     <h3> Email: ${his.email}</h3>`
//     function setpic(){
//         document.getElementById("Propic").addEventListener("change", function (){
//     const file = this.files[0];
//     const reader =new FileReader()
//     reader.onload=JSON.parse(localStorage.getItem("myusers")) || {}
//     myuser.ProImage = reader.result
//     localStorage.setItem("myusers",JSON.stringify(user))
//     alert("ok")
// })

    // his[cur].ProImage = ProPic.value
    // localStorage.setItem("myusers",JSON.stringify(alluser))
    //  console.log(his);
    // let pic = ProPic.value
    // console.log(pic)
// }


const seaRch=()=>{
    // alert("working")
    if(!srchuser.value){
        showAlert("please enter Username to search 😊😂",'alert alert-danger mt-3 text-center w-50  m-auto')
        setTimeout(()=>{
          showAlert("","")
      },3000)
    } else{
        alluser.map((user,i)=>{
            if ( user.Username==srchuser.value) {
                console.log(user);
                localStorage.setItem("searchcur",i)
                found = true
            }
        })
        if(found==true){
            alert("ok")
            
            // window.location.href="dash.html"
        } else if(found==false){
            // alert("incrediential Details")
                    showAlert("User Not Found 😊😂",'alert alert-danger mt-3 text-center w-50  m-auto')
        setTimeout(()=>{
          showAlert("","")
      },3000)
        }
    }
}
// let fat = Image
    // let users = alluser[0].Username
    // console.log(users)
// function seaRch(){

//     // console.log("okay")
//     let Search = srchuser.value 
//     if(!Search){
//         // console.log("no")
//         alert("pls enter username to search")
//     }else if(alluser[0].Username ==Search){
//         // alert("User Not Found")
//         console.log(alluser.i)
//     }
// }