let mouseArray = [];
let DiffArray = [];
let clickTrue = [];
let arrayItems = 1000
let mouseIndex = 0;
let flag = true;
let socket;
function connect() {
    socket = new WebSocket("ws://localhost:8080");
    socket.addEventListener("open", () => console.log("WebSocket connected"));
    // Reconnect if the server restarts
    socket.addEventListener("close", () => setTimeout(connect, 1000));
}
connect();

function sendMouseArray(index) {
    const point = mouseArray[index];
   
//sends mouse array to server as JSON
    if (socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ x: point[0], y: point[1] ,}));
    }
    else {
        console.log("WebSocket not connected");
    }
}


function clearArrays() {
    mouseArray = [];
    DiffArray = [];
    clickTrue = [];
    mouseIndex = 0;

}



if (flag) {
    window.addEventListener('mousemove', (event) => {

        xMapped = event.clientX;
        yMapped = event.clientY;



         let xadj = Math.round(mapRange(xMapped, 0, window.innerWidth, -1000, 1000));
         let yadj = Math.round(mapRange(yMapped, 0, window.innerHeight, 1000, -1000));

        let coor = "Coordinates: (" + xadj + "," + yadj + ")";
        document.getElementById("demo").innerHTML = coor;

        const i = mouseIndex;
        mouseArray[i] = [xadj, yadj];
        clickTrue[i] = false;

        //speed calculation
        DiffArray[i] = i > 0
            ? [mouseArray[i][0] - mouseArray[i - 1][0], mouseArray[i][1] - mouseArray[i - 1][1]]
            : [0, 0];

        sendMouseArray(i);
        mouseIndex = (mouseIndex + 1) % arrayItems;
        if (mouseIndex == 0) {
            
            clearArrays();
        }

        document.getElementById("array").textContent = mouseArray.map((xValue) => xValue[0]).toString();
        document.getElementById("arrayy").textContent = mouseArray.map((yValue) => yValue[1]).toString();
        document.getElementById("triangle").textContent = clickTrue.toString();
       

    });

}
function pointsToPath(points) {
    return points
      .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
      .join(" ");
  }


window.addEventListener('click', () => {
    // mouseIndex points at the next empty slot, so the click belongs to the last recorded point
    const last = (mouseIndex - 1 + arrayItems) % arrayItems;
    if (!mouseArray[last]) return;
    clickTrue[last] = true;
    sendMouseArray(last);
    document.getElementById("triangle").textContent = clickTrue.toString();
});











const mapRange = (value, inMin, inMax, outMin, outMax) => {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};


const button = document.getElementById("button");
button.addEventListener("click", () => {
    flag = false;
    async function step() {
        for (let i = 0; i < arrayItems; i++) {
            let point = mouseArray[i];
            if (!point) continue;
            let diff = DiffArray[i];
            let x = point[0];
            let y = point[1];
            let difx = diff ? diff[0] : undefined;
            let dify = diff ? diff[1] : undefined;
            const box = document.getElementById("box");
            const rotation = Number.isFinite(difx) ? difx : 0;
            box.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
            box.style.mixBlendMode = "multiply";
            ;
            if (clickTrue[i]) {
                document.getElementById("box").style.backgroundColor = 'red';
            }
            else {
                document.getElementById("box").style.backgroundColor = 'blue';
            }
            await new Promise((resolve) => setTimeout(resolve, 1 / Math.abs(difx) + 50));
        }
    }



    step();
    flag = true;
});


const buttonDraw= document.getElementById("button");
buttonDraw.addEventListener("click", () => {

firstArray=mouseArray.map(row => row[0])
secondArray=mouseArray.map(row => row[1])
    diffArray=DiffArray.map(row => row[0])
clicks=clickTrue.map(row => row ? 1 : 0)
    socket.send(JSON.stringify({xPos: firstArray, yPos: secondArray, clicks: clicks,diff: diffArray }));
    document.getElementById("line").setAttribute("d", pointsToPath(mouseArray));

});


const clearButton = document.getElementById("buttonClear");
clearButton.addEventListener("click", () => {
clearArrays();
});











