const calBtn = document.querySelector("#cal");
const display = document.querySelector("#display");
const age = document.querySelector(".age");

calBtn.onclick = () =>{
    age.style.display = "block";
    let dd = Number(document.querySelector("#dd").value);
    let mm = Number(document.querySelector("#mm").value);
    let yy = Number(document.querySelector("#yy").value);

    if(dd && mm && yy){
        let date = new Date();
        let cdd = date.getDate();
        let cmm = date.getMonth() + 1;
        let cyy = date.getFullYear();

        let month = [31,28,31,30,31,30,31,31,30,31,30,31]

        if(dd > cdd){
            cdd += month[cmm - 1];
            cmm -= 1;
        }
        if(mm > cmm){
            cmm += 12;
            cyy -= 1;
        }
        let d = cdd - dd;
        let m = cmm - mm;
        let y = cyy - yy;

        display.innerHTML = `${y} years, ${m} months and ${d} days`
        document.querySelector("#dd").value = "";
        document.querySelector("#mm").value = "";
        document.querySelector("#yy").value = "";
        document.querySelector("#dd").focus();
    }
    else{
        alert("Fill All Input");
    }

}