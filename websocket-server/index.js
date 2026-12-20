let mouseArray = [];
let DiffArray = [];
let clickTrue = [];
let arrayItems = 100
let mouseIndex = 0;
let flag = true;
const socket = new WebSocket("ws://localhost:8080");





function sendMouseArray(index) {
    const point = mouseArray[index];
    if (!point || socket.readyState !== WebSocket.OPEN) return;
    socket.send(JSON.stringify({ x: point[0], y: point[1] }));
}

socket.addEventListener("message", (event) => {
    const received = document.getElementById("received");
    if (received) received.textContent = String(event.data);
});
function clearArrays() {
    mouseArray = [];
    DiffArray = [];
    clickTrue = [];
    mouseIndex = 0;
}




    window.addEventListener('mousemove', (event) => {

        xMapped = event.clientX;
        yMapped = event.clientY;



        // let xMapped = Math.round(mapRange(x, 0, window.innerWidth, 0, 100));
        // let yMapped = Math.round(mapRange(y, 0, window.innerHeight, 0, 100));

        let coor = "Coordinates: (" + xMapped + "," + yMapped + ")";
        document.getElementById("demo").innerHTML = coor;

        mouseArray[mouseIndex] = [xMapped, yMapped];
        sendMouseArray(mouseIndex);
        mouseIndex = (mouseIndex + 1) % arrayItems;
        clickTrue[mouseIndex] = false;
        if (mouseIndex == 0) {
            clearArrays();
        }


        //speed calculation
        DiffArray[mouseIndex] = mouseIndex > 1
            ? [mouseArray[mouseIndex - 1][0] - mouseArray[mouseIndex - 2][0], mouseArray[mouseIndex - 1][1] - mouseArray[mouseIndex - 2][1]]
            : [0, 0];

        document.getElementById("array").textContent = mouseArray.map((xValue) => xValue[0]).toString();
        document.getElementById("arrayy").textContent = mouseArray.map((yValue) => yValue[1]).toString();
        document.getElementById("triangle").textContent = clickTrue.toString();
       

    });


function pointsToPath(points) {
    return points
      .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
      .join(" ");
  }

<<<<<<< HEAD
=======


window.addEventListener('click', () => {
    clickTrue[mouseIndex] = true;
});

>>>>>>> parent of 2dfd0df (delete slop)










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
