const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();

  document.getElementById("nameError").innerText="";
  document.getElementById("emailError").innerText="";

  let valid=true;

  if(name===""){
    document.getElementById("nameError").innerText="Name is required";
    valid=false;
  }

  const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(email===""){
    document.getElementById("emailError").innerText="Email is required";
    valid=false;
  }
  else if(!emailPattern.test(email)){
    document.getElementById("emailError").innerText="Enter valid email";
    valid=false;
  }

  if(valid){
    alert("Message Sent Successfully!");
    form.reset();
  }
});

function addTask(){

  let taskInput=document.getElementById("taskInput");
  let task=taskInput.value.trim();

  if(task==="") return;

  let li=document.createElement("li");

  li.innerHTML=`
    ${task}
    <button class="delete-btn"
      onclick="this.parentElement.remove()">
      Delete
    </button>
  `;

  document.getElementById("taskList").appendChild(li);

  taskInput.value="";
}