button = document.getElementById("b");
sec = document.getElementById("sec");
min = document.getElementById("min");
hour = document.getElementById("hour");
const ip1 = document.getElementById("i1");
const ip2 = document.getElementById("i2");
button.addEventListener("click", starttime);
function starttime() {

    // console.log(b2.textContent)
    if (button.textContent === 'Start Task') {
        let s = 0;
        let m = 0;
        let h = 0;
        button.textContent = 'Stop Task';
        button.style.setProperty('background-color', "red");
        intervelid = setInterval(function () {
            s++
            if (s >= 60) {
                s = 0;
                m++;
            }
            if (m >= 60) {
                m = 0;
                h++;
            }
            sec.textContent = s.toString().padStart(2, '0');
            min.textContent = m.toString().padStart(2, '0') + " :";
            hour.textContent = h.toString().padStart(2, '0') + " :";

        }, 1000)
    }
    else if(ip1.value!="" && ip2.value!="" && button.textContent === 'Stop Task')
     {
        button.textContent = 'Start Task';
        button.style.setProperty('background-color', "green");
        clearInterval(intervelid);
       
        // const ip1 = document.getElementById("i1");
        // const ip2 = document.getElementById("i2");
        // const sec = document.getElementById("sec");
        // const min = document.getElementById("min");
        // const hour = document.getElementById("hour");
        var d1 = `
              <tr>    
                <td style="text-align: center;color: red">${ip1.value}</td>
                <td style="text-align: center;color: red">${ip2.value}</td>
                <td style="text-align: center;color: red">${hour.innerHTML} ${min.innerHTML} ${sec.innerHTML}</td>
             </tr>`
            
                ta.innerHTML += d1;
                ip1.value = "";
                ip2.value = "";
                sec.innerHTML="00";
                min.innerHTML="00 :";
                hour.innerHTML="00 :";
    }
    else{
        alert("Please enter Task and Discription")
    }
}