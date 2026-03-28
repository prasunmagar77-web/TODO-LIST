const body = document.getElementById("body");
body.style.backgroundColor = "#000";

const input = document.getElementById("input");
const btn = document.getElementById("btn");
const para = document.getElementById("para");
const delete_btn = document.getElementById("delete-btn");
const edit_btn = document.getElementById("editbtn");
const inner_input = document.getElementById("inner-input");
const applybtn = document.getElementById("applybtn");

const handletodolist = () => {

    para.innerText = `${para.innerText} ${input.value}`;
    input.value = "";
};

const handleDelete = () => {
    para.innerText = "";
};

const handleEdit = () => {
    inner_input.style.display = "inline";
    applybtn.style.display = "inline";
    edit_btn.style.display = "none";
};

const handleapply = () => {
    const show = inner_input.value;
    para.innerText = show;
    inner_input.style.display = "none";
    applybtn.style.display = "none";
    edit_btn.style.display = "inline";

    inner_input.value = "";
};

applybtn.addEventListener("click", handleapply);    

edit_btn.addEventListener("click", handleEdit);

delete_btn.addEventListener("click", handleDelete);

btn.addEventListener("click", handletodolist);
