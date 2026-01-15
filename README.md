# Real-Time Object Detection System

## Project Overview
This project implements a real-time object detection system that runs directly in the web browser using a pre-trained deep learning model. The system captures live video from a webcam, detects multiple objects in real time, and displays bounding boxes, object labels, confidence scores, object count, and FPS on the video stream.

The project is built entirely using HTML, CSS, and JavaScript, with TensorFlow.js enabling in-browser machine learning inference.

## Key Features
- Live webcam video capture
- Real-time object detection in the browser
- Bounding boxes with object labels and confidence scores
- Live object count display
- FPS (Frames Per Second) monitoring
- Professional gradient-based user interface
- No backend or server required

## Technologies Used
- HTML5  
- CSS3 (Modern Gradient UI)  
- JavaScript  
- TensorFlow.js  
- COCO-SSD Pre-trained Model  

## How It Works
1. The browser accesses the webcam using JavaScript.
2. TensorFlow.js loads the COCO-SSD pre-trained object detection model.
3. Each video frame is analyzed in real time.
4. Detected objects are highlighted with bounding boxes.
5. Object labels, confidence scores, total object count, and FPS are displayed.
6. The output updates continuously as the video stream runs.

## How to Run the Project
1. Download or clone this repository.
2. Open the project folder.
3. Run the project using a local server (recommended):
   - Use **Live Server** extension in VS Code  
   **OR**
   - Open `index.html` directly in a modern browser.
4. Click **Start Detection** and allow camera access.

## Future Enhancements
- Object tracking with unique IDs
- Person counting and analytics
- Video file upload and processing
- YOLO-based backend integration
- Performance optimization for low-end devices

## Use Cases
- Smart surveillance systems
- Human detection
- Real-time monitoring applications
- Computer vision learning projects

## Author
**Saba Khatoon**

## License
This project is created for learning and internship purposes.


