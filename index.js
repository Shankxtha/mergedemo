const mybtn = document.querySelector("#conbtn");
const con = document.querySelector("#container");

function changeButtonColor(e) {
    mybtn.style.backgroundColor = "red";
    con.style.backgroundColor = "blue";
}

mybtn.addEventListener("click", changeButtonColor);




