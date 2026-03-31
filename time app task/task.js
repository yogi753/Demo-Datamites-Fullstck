//select
// const button = document.getElementById('button-select').addEventListener('mouseover', myFunction)
// //function
// function myFunction()
// {
//     console.log("Hi all")   
// }


//-----------------------------------------------------------------------------

const table = document.getElementById("table");
document.getElementById("demo").addEventListener("click",myFunction);
function myFunction(){
    const val1= document.getElementById("task").value;
    const val2= document.getElementById("description").value;
    const val3= document.getElementById("time").value;
    var data = `<tr><td>${val1}</td><td>${val2}</td><td>${val3}</td></tr>`
    table.innerHTML+=data;
    document.getElementById("task").value="";
    document.getElementById("description").value="";
    document.getElementById("time").value="";
}

//-----------------------------------------------------------------------------


const timer_ctrl = document.getElementById("start")
  timer_ctrl.addEventListener("click",startTimer)
  console.log(timer_ctrl)
  const time1=document.getElementById("time1")
let intervalID


function startTimer()
{
    console.log(timer_ctrl.textContent)
    if(timer_ctrl.textContent ==='stop')
    {
        timer_ctrl.textContent='start'
        clearInterval(intervalID)
        {
            time1.textContent='0'
        }
    }
    else if(timer_ctrl.textContent === 'start'){
        timer_ctrl.textContent='stop'

    let curNo=0
    intervalID= setInterval(function(){
        console.log(time1)
        time1.textContent=curNo++
    },1000)

    time1.style.setProperty('color','red')
    start.style.setProperty('background-color','orange')
    }
}


//Complete the full task---------------------------------------



