function myfunction(){
    const data = new Date();
    //Time
    let H = data.getHours();
    let M = data.getMinutes();
    let S = data.getSeconds();
    ///16
    let ampm = (H<12)? "AM" : "PM";

    if(H > 12){
        H = H - 12;
    }
    H = (H < 10) ? '0' + H : H;
    M = (M < 10) ? '0' + M : M;
    S = (S < 10) ? '0' + S : S;
    

    document.getElementById("Hours").textContent = H + ":";
    document.getElementById("Minutes").textContent = M + ":";
    document.getElementById("Seconds").textContent = S;
    document.getElementById("ampm").textContent= ampm;

     //date
    let Days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let Months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

    let Day = Days[data.getDay()];
    let Month = Months[data.getMonth()];
    let Year = data.getFullYear();
    let DateNum = data.getDate();

    document.getElementById("Day").textContent = Day + ",";
    document.getElementById("Month").textContent = " " + Month + " " + DateNum + ",";
    document.getElementById("Year").textContent = Year;
}

setInterval(myfunction, 1000);
myfunction();





