let mouseArray = [];
let DiffArray = [];
let clickTrue = [];
let arrayItems = 1000
let mouseIndex = 0;
let flag = true;
const socket = new WebSocket("ws://localhost:8080");





function sendMouseArray(index) {
    const point = mouseArray[index];
//sends mouse array to server as JSON
    socket.send(JSON.stringify({ x: point[0], y: point[1] , clicks: clickTrue[index] }));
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



        // let xMapped = Math.round(mapRange(x, 0, window.innerWidth, 0, 100));
        // let yMapped = Math.round(mapRange(y, 0, window.innerHeight, 0, 100));

        let coor = "Coordinates: (" + xMapped + "," + yMapped + ")";
        document.getElementById("demo").innerHTML = coor;

        const i = mouseIndex;
        mouseArray[i] = [xMapped, yMapped];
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

function drawCircle(){
    if(clickTrue[mouseIndex]){
        const circle = document.createElement("circle");
        circle.setAttribute("cx", mouseArray[mouseIndex][0]);
        circle.setAttribute("cy", mouseArray[mouseIndex][1]);
        circle.setAttribute("r", 10);
        circle.setAttribute("fill", "red");
        document.getElementById("area").appendChild(circle);
    }
    else{
        const circle = document.createElement("circle");
        circle.setAttribute("cx", mouseArray[mouseIndex][0]);
        circle.setAttribute("cy", mouseArray[mouseIndex][1]);
        circle.setAttribute("r", 10);
        circle.setAttribute("fill", "blue");
        document.getElementById("area").appendChild(circle);
    }
}

window.addEventListener('click', () => {
    const last = mouseIndex - 1;
    if (last >= 0) clickTrue[last] = true;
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
    document.getElementById("line").setAttribute("d", pointsToPath(mouseArray));

});
