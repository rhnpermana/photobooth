const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const startCameraBtn = document.getElementById('start-camera');
const takePhotoBtn = document.getElementById('take-photo');
const photoGallery = document.getElementById('photo-gallery');

let stream = null;

// Start camera
startCameraBtn.addEventListener('click', async () => {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
        startCameraBtn.disabled = true;
        takePhotoBtn.disabled = false;
    } catch (error) {
        console.error('Error accessing camera:', error);
        alert('Unable to access camera. Please check permissions.');
    }
});

// Take photo
takePhotoBtn.addEventListener('click', () => {
    const context = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Create photo container
    const photoContainer = document.createElement('div');
    photoContainer.classList.add('photo-container');

    // Create image element
    const img = document.createElement('img');
    img.src = canvas.toDataURL('image/png');
    img.classList.add('captured-photo');

    // Create save button
    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Save Photo';
    saveBtn.classList.add('save-btn');
    saveBtn.addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = `photobooth-${Date.now()}.png`;
        link.href = img.src;
        link.click();
    });

    // Add elements to container
    photoContainer.appendChild(img);
    photoContainer.appendChild(saveBtn);

    // Add to gallery
    photoGallery.appendChild(photoContainer);
});

// Stop camera when page unloads
window.addEventListener('beforeunload', () => {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
});
