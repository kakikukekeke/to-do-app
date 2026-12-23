
const ul = document.querySelector(".chek_list ul");
const button = document.getElementById("add");
const task = JSON.parse(localStorage.getItem("task")) || [];

for (let i = 0; i < task.length; i++) {
    const checkbox = document.createElement("input");
    const li = document.createElement("li");
    const img = document.createElement("img");
    const span = document.createElement("span");
    const label = document.createElement("label");

    img.src = "del.png"
    checkbox.type = "checkbox";
    span.textContent = task[i].name;
    checkbox.checked = task[i].done;

    ul.appendChild(li);
    li.appendChild(label);
    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(img);
    checkbox.addEventListener("change", function () {
        const index = task.findIndex(function (item) {
            return item.name === span.textContent;
        });
        if (index !== -1) {
            task[index].done = checkbox.checked;
            localStorage.setItem("task", JSON.stringify(task));
        }

    })


    img.addEventListener("click", function () {

        const index = task.findIndex(function (item) {
            return item.name === span.textContent;
        });
        if (index !== -1) {
            li.remove();
            task.splice(index, 1)
            console.log(task);
            localStorage.setItem("task", JSON.stringify(task));
        }
    });
}




button.addEventListener("click", function () {
    const input = document.getElementById("task_input");
    const checkbox = document.createElement("input");
    const li = document.createElement("li");
    const img = document.createElement("img");
    const span = document.createElement("span");
    const label = document.createElement("label");
    img.src = "del.png"
    console.log(input.value)
    checkbox.type = "checkbox";
    span.textContent = input.value;
    task.push({ name: input.value, done: checkbox.checked });
    console.log(task);
    localStorage.setItem("task", JSON.stringify(task));
    ul.appendChild(li);
    li.appendChild(label);
    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(img);

    checkbox.addEventListener("change", function () {
        const index = task.findIndex(function (item) {
            return item.name === span.textContent;
        });
        if (index !== -1) {
            task[index].done = checkbox.checked;
            localStorage.setItem("task", JSON.stringify(task));
        }

    })
    img.addEventListener("click", function () {

        const index = task.findIndex(function (item) {
            return item.name === span.textContent;
        });
        if (index !== -1) {
            li.remove();
            task.splice(index, 1)
            console.log(task);
            localStorage.setItem("task", JSON.stringify(task));
        }
    });


});
