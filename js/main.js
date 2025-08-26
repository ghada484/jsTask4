function ToDoList(){
    var works = document.getElementById('works').value;
    var result = document.getElementById('result');
    if(works==""){
        alert("Enter Value");
        return false;
    }
    else{
        var MyLi = document.createElement("li");
        MyLi.className = "list-group-item d-flex justify-content-between align-items-center";

        var spanText = document.createElement("span");
        spanText.textContent = works;

        var deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-danger btn-sm";
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
        deleteBtn.onclick = function () {
          MyLi.remove();
        };

        MyLi.appendChild(spanText);
        MyLi.appendChild(deleteBtn);
        result.appendChild(MyLi);
        document.querySelector("#works").value ="";
        return false;
    }
}