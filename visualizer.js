function draw(x, y) {
    const canvas = document.getElementById("visualizer-canvas");
    const ctx = canvas.getContext("2d");
    
    canvas.height

    ctx.fillStyle = "rgb(200 0 0)";
    // ctx.stroke = "rgb(200 0 0)"

    ctx.beginPath();
    ctx.arc(x, y, 3, 0, 2 * Math.PI);
    ctx.fill()
    if (x == 0) {
        ctx.stokeStyle = "red";
    }
    ctx.stroke();

}

function test(sawSynth) {

    console.log(sawSynth)
}

test();
function sleep(time) {
  return new Promise((resolve) => setTimeout(resolve, time));
}