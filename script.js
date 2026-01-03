function addItem() {
    const input = document.getElementById("itemInput");
    const itemText = input.value.trim();

    if (itemText === "") {
        alert("Please enter an item!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = itemText;

    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "✖";
    deleteBtn.className = "delete";

    deleteBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(deleteBtn);
    document.getElementById("itemList").appendChild(li);

    input.value = "";
}