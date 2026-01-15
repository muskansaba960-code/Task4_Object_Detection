const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const infoText = document.querySelector("p");

let model;
let stream;
let lastTime = performance.now();

// Start camera & load model
async function startDetection() {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;

    infoText.innerText = "Loading AI model...";
    model = await cocoSsd.load();
    infoText.innerText = "Model loaded. Detecting objects...";

    detectFrame();
}

// Stop camera
function stopCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    infoText.innerText = "Detection stopped.";
}

// Detect objects
async function detectFrame() {
    if (!video.videoWidth) {
        requestAnimationFrame(detectFrame);
        return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const predictions = await model.detect(video);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 🔢 Object Count
    infoText.innerText = `Detected Objects: ${predictions.length}`;

    predictions.forEach(prediction => {
        const [x, y, width, height] = prediction.bbox;

        // Bounding Box
        ctx.strokeStyle = "#00ffcc";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, width, height);

        // Label
        ctx.fillStyle = "#00ffcc";
        ctx.font = "16px Arial";
        ctx.fillText(
            `${prediction.class} (${Math.round(prediction.score * 100)}%)`,
            x,
            y > 15 ? y - 5 : 15
        );
    });

    // ⚡ FPS Counter
    const now = performance.now();
    const fps = Math.round(1000 / (now - lastTime));
    lastTime = now;

    ctx.fillStyle = "#ffeb3b";
    ctx.font = "14px Arial";
    ctx.fillText(`FPS: ${fps}`, 10, 20);

    requestAnimationFrame(detectFrame);
}
