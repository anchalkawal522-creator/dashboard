function login(){

    let user= document.getElementById("name").value;
    let pass=document.getElementById("password").value;

    let msg=document.getElementById("msg");


    if(user==="Anchal"|| pass==="123456"){
    document.getElementById("loginbox").style.display="none";
    document.getElementById("dashboard").classList.remove("hidden");}
    else{
        msg.innerText="login invalid"
        msg.style.color="red"
    }
}



// task manageer

let tasks = [];

function addtask(){

    let input = document.getElementById("task");

    if(input.value === ""){
        alert("enter task");
        return;
    }

    let task = {
        id: Date.now(),
        name: input.value
    };

    tasks.push(task);
    input.value = "";
    showtask();

}


function showtask(){

    let list = document.getElementById("tasklist");
      list.innerHTML = "";
     tasks.forEach(function(task){

        let li = document.createElement("li");
         li.innerText = task.name;

        li.onclick = function(){
            dltTask(task.id);
        };

        list.appendChild(li);

    });
}


function dltTask(id){

    tasks = tasks.filter(function(task){
        return task.id !== id;
    });

    showtask();

}



// notes

let notes = [];

function savenote(){

  let noteText = document.getElementById("notebook").value;

  if(noteText === ""){
    alert("Write something");
    return;
  }

  notes.push(noteText);

  document.getElementById("notebook").value = "";

  shownotes();
}


function shownotes(){

  let box = document.getElementById("notes");

  box.innerHTML = "";

  notes.forEach(function(note){

    let div = document.createElement("div");
    div.className = "note";
    div.innerText = note;
     box.appendChild(div);

  });

}
// expnce
let balance=20;
function add(){

  let amount = Number(document.getElementById("amount").value);
  let type = document.getElementById("type").value;

  if(amount === 0){
    alert("Enter Amount");
    return;
  }

  if(type === "income"){
    balance += amount;
  }else{
    balance -= amount;
  }
  document.getElementById("balance").innerText =
    "Balance: " + balance;

  document.getElementById("amount").value = "";

}


// timer
 let seconds = 0;
let timer = null;

function starttimer(){

  if(timer !== null) return;

  timer = setInterval(function(){

    seconds++;

    let min = Math.floor(seconds/60);
    let sec = seconds % 60;

    document.getElementById("timer").innerText=
    min + ":" + (sec < 10 ? "0" : "") + sec;

  }, 1000);
}

function stoptimer(){

  clearInterval(timer);
  timer = null;

}


// quote
let quotes = [
  "Believe in yourself",
  "Never give up",
  "Dream big",
  "Stay positive"
];

let btn = document.getElementById("button");

async function getquote(){

  return new Promise((resolve)=>{

    setTimeout(()=>{

      let i = Math.floor(Math.random() * quotes.length);
      resolve(quotes[i]);

    },1000);

  });

}

btn.onclick = async function(){

  let quote = await getquote();

  document.getElementById("quotebox").innerText = quote;

};