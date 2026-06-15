   // ** showAlert open **
function showAlert(msg,className){
alertmsg.innerText =msg
alertmsg.className =className
}
// ** showalert close **

// ** get data open **
let cur = localStorage.getItem("newcur");
    var users = JSON.parse(localStorage.getItem("myusers"));
    let local = users[cur].Quizes;
// ** get data close **

// ** dispaly open **
function display(){
   console.log(local);
   myTable.innerHTML =""
   myTable.innerHTML +=`
   <tr style="text-align:center;">
      <th>S/N</th>
      <th>Type</th>
      <th>score</th>
      <th>time</th>
      <th>actions</th>
  </tr>
   `
   for (let index=0;index <local.length; index++ ) {
    // myTable.innerHTML =""
    myTable.innerHTML +=`
  <tr style="text-align:center;">
   <td>${[index+1]}</td>
   <td id="Name" >${local[index].Quiztype}</td>
   <td>${local[index].Score}</td>
   <td>${local[index].time}</td>
   <td> <button class="btn btn-danger my-2" onclick="del(${index})">delete History</button>
   </td>
  </tr>`
    
   }
    }
   //  ** display close**

function Backtohome(){
    window.location.href="dashboard.html"
}