
const ul = document.querySelector(".chek_list ul");
const button = document.getElementById("add");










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
    li.classList.add("onelist");
    ul.appendChild(li);
    li.appendChild(label);
    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(img);
    img.addEventListener("click", function () {

        li.remove();
    });
});