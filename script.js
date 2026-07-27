
let input = document.getElementById("input_box")
let AddTask = document.getElementById("add_button")
let mainList = document.getElementById("listContainer")
let filterSelect = document.getElementById("filter_select")
let idx = 0;
let tasks = [];


function saveTask() {
    
    let save = [];

    for (let i = 0; i < tasks.length; i++) {
       save.push({
        text : tasks[i].text,
        status : tasks[i].status

       })     
    }
    localStorage.setItem("myTask", JSON.stringify(save));

}

function loadTask() {
    
    let saved = JSON.parse(localStorage.getItem("myTask"));

    if(!saved.length && !Array.isArray(saved)) {
        return;
    }

    for (let i = 0; i < saved.length; i++) {
        if (saved == null) {
            return
        }
        else{
            createTask(saved[i].text,saved[i].status)
        }
        
    }
}


function filterTasks() {
    let filterValue = filterSelect.value;

    tasks.forEach(task => {
        if (!task.el.parentElement) {
            return;
        }

        if (filterValue === "all") {
            task.el.style.display = "flex";
            return;
        }

        task.el.style.display = task.status === filterValue ? "flex" : "none";
    });
}

function addTask() {
    if (input.value.trim().length == 0) {
        alert("Task is Empty")
        return;
    }

    createTask(input.value, "Incomplete")

    filterTasks();
    input.value = "";
     saveTask();
}


function createTask(text,status) {
    
    let newList = document.createElement("li");
    newList.className = "pl-[33px] pb-5 pt-4 break-word pb-2 flex items-center  max-w-[735px] w-full min-h-[78px] border-1 border-white/70 rounded-[85px] backdrop-blur-[32px] bg-[#C4BABA5E]/50 ";
    newList.dataset.status = status;

    let newPara = document.createElement("p");
    newPara.className = "text-[30px] max-[746px]:text-[20px] max-w-[533px] w-full max-[746px]:max-w-[340px] max-[746px]:w-full  font-[400] font-[baloo tammudu] leading-[1] tracking-0 text-white";
    newPara.textContent = text;

    let newDiv = document.createElement("div");
    newDiv.className = "max-[540px]:gap-[2px] absolute left-[566px] max-[746px]:left-[500px] max-[666px]:left-[450px] max-[620px]:left-[380px] flex items-center gap-[19px] h-[50px] w-[135px]";

    let newImg1 = document.createElement("img");
    newImg1.src = "./Assets/Component 1.png";
    newImg1.className = "w-[55px] h-[50px]";

    if (status === "Complete") {
    newImg1.isChecked = true;
} else {
    newImg1.isChecked = false;
}

    newImg1.onclick = function () {
        if (!newImg1.isChecked) {
            newImg1.src = "Assets/Property 1=Check Mark.png";
            newPara.classList.add("line-through");
            newImg1.isChecked = true;
            newList.dataset.status = "Complete";
            task.status = "Complete";
            saveTask();
        } else {
            newImg1.src = "Assets/Component 1.png";
            newPara.classList.remove("line-through");
            newImg1.isChecked = false;
            newList.dataset.status = "Incomplete";
            task.status = "Incomplete";
              saveTask();
        }

        filterTasks();
    };

    let delIcon = document.createElement("img");
    delIcon.src = "Assets/Trash.png";
    delIcon.className = "w-[60px] h-[42px]";
    delIcon.onclick = function () {
        newList.remove();
        tasks = tasks.filter(item => item.el !== newList);
          saveTask();
    };

    newDiv.append(newImg1, delIcon);
    newList.append(newPara, newDiv);
    mainList.prepend(newList);

    let task = {
        el: newList,
        status: "Incomplete",
        text : text
    };

    tasks.push(task);
     
}

filterSelect.addEventListener("change", filterTasks);

//FOR PRESS ENTER TO ADD TASKS
input.addEventListener("keypress", function(event) {
    if(event.key === "Enter") {
        addTask();
    }
});

loadTask();
