

let input = document.getElementById("input_box")
let AddTask = document.getElementById("add_button")
let mainList = document.getElementById("listContainer")
let filterSelect = document.getElementById("filter_select")
let idx = 0;
let tasks = [];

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

    let newList = document.createElement("li");
    newList.className = "pl-[33px] break-word pb-2 flex items-center w-[735px] min-h-[78px] border-1 border-white/70 rounded-[85px] backdrop-blur-[32px] bg-[#C4BABA5E]/50 ";
    newList.dataset.status = "Incomplete";

    let newPara = document.createElement("p");
    newPara.className = "text-[30px] max-w-[533px] font-[400] font-[baloo tammudu] leading-[1] tracking-0 text-white";
    newPara.textContent = input.value;

    let newDiv = document.createElement("div");
    newDiv.className = "absolute left-[566px] flex items-center gap-[19px] h-[50px] w-[135px]";

    let newImg1 = document.createElement("img");
    newImg1.src = "Assets/Component 1.png";
    newImg1.className = "w-[55px] h-[50px]";
    newImg1.isChecked = false;

    newImg1.onclick = function () {
        if (!newImg1.isChecked) {
            newImg1.src = "Assets/Property 1=Check Mark.png";
            newPara.classList.add("line-through");
            newImg1.isChecked = true;
            newList.dataset.status = "Complete";
            task.status = "Complete";
        } else {
            newImg1.src = "Assets/Component 1.png";
            newPara.classList.remove("line-through");
            newImg1.isChecked = false;
            newList.dataset.status = "Incomplete";
            task.status = "Incomplete";
        }

        filterTasks();
    };

    let delIcon = document.createElement("img");
    delIcon.src = "Assets/Trash.png";
    delIcon.className = "w-[60px] h-[42px]";
    delIcon.onclick = function () {
        newList.remove();
        tasks = tasks.filter(item => item.el !== newList);
    };

    newDiv.append(newImg1, delIcon);
    newList.append(newPara, newDiv);
    mainList.prepend(newList);

    let task = {
        el: newList,
        status: "Incomplete"
    };

    tasks.push(task);
    filterTasks();
    idx++;
    input.value = "";
}

filterSelect.addEventListener("change", filterTasks);
