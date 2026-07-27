const style = document.createElement("style");

style.textContent = `
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Arial,sans-serif;
}

body{
    display:flex;
    justify-content:center;
    align-items:center;
    height:100vh;
    background:linear-gradient(135deg,#667eea,#764ba2);
}

.container{
    width:400px;
    background:white;
    padding:25px;
    border-radius:15px;
    box-shadow:0 10px 30px rgba(0,0,0,.3);
}

h1{
    text-align:center;
    margin-bottom:20px;
}

.inputBox{
    display:flex;
    gap:10px;
}

input{
    flex:1;
    padding:12px;
    border:2px solid #ddd;
    border-radius:8px;
    font-size:16px;
}

button{
    padding:12px 18px;
    border:none;
    border-radius:8px;
    background:#4CAF50;
    color:white;
    cursor:pointer;
}

button:hover{
    background:#388E3C;
}

ul{
    list-style:none;
    margin-top:20px;
}

li{
    display:flex;
    justify-content:space-between;
    align-items:center;
    background:#f5f5f5;
    padding:12px;
    border-radius:8px;
    margin-bottom:10px;
}

.task{
    flex:1;
    cursor:pointer;
}

.completed{
    text-decoration:line-through;
    color:gray;
}

.delete{
    background:red;
    padding:8px 12px;
}

.delete:hover{
    background:darkred;
}
`;

document.head.appendChild(style);

// ---------- HTML ----------

const container = document.createElement("div");
container.className = "container";

const title = document.createElement("h1");
title.innerText = "📝 Todo App";

const inputBox = document.createElement("div");
inputBox.className = "inputBox";

const input = document.createElement("input");
input.placeholder = "Enter Task";

const addBtn = document.createElement("button");
addBtn.innerText = "Add";

const list = document.createElement("ul");

inputBox.append(input, addBtn);
container.append(title, inputBox, list);
document.body.appendChild(container);

// ---------- Local Storage ----------

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks(){

    list.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.className = "task";
        span.innerText = task.text;

        if(task.done){
            span.classList.add("completed");
        }

        span.onclick = ()=>{

            tasks[index].done = !tasks[index].done;
            saveTasks();
            displayTasks();

        };

        const del = document.createElement("button");
        del.innerText = "Delete";
        del.className = "delete";

        del.onclick = ()=>{

            tasks.splice(index,1);
            saveTasks();
            displayTasks();

        };

        li.append(span,del);
        list.appendChild(li);

    });

}

function addTask(){

    const text = input.value.trim();

    if(text===""){
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text:text,
        done:false
    });

    saveTasks();
    displayTasks();

    input.value="";
}

addBtn.onclick = addTask;

input.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){
        addTask();
    }

});

displayTasks();