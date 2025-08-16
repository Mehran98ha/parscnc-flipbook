// Function to toggle modal open/close state
function toggleModal(event) {
    const modal = document.getElementById("modal");
    const tab = document.querySelector(".floating-tab");
  
    // Add click animation on opening the modal
    if (!modal.classList.contains("open")) {
      const animation = document.createElement("div");
      animation.className = "click-animation";
      animation.style.width = "40px";
      animation.style.height = "40px";
      animation.style.top = `${event.clientY}px`;
      animation.style.left = `${event.clientX - 20}px`;
      document.body.appendChild(animation);
      setTimeout(() => animation.remove(), 1000);
    }
  
    // Toggle the modal and tab visibility
    modal.classList.toggle("open");
    tab.classList.toggle("open");
  
    // Add or remove the close listener for clicking outside the modal
    if (modal.classList.contains("open")) {
      document.addEventListener("click", closeModalOnOutsideClick);
      stopCloseVideo();
      addCloseButton();
    } else {
      document.removeEventListener("click", closeModalOnOutsideClick);
      stopCloseVideo();
      deleteCloseButton()
    }
  }
  
  // Function to close modal when clicking outside of it
  function closeModalOnOutsideClick(event) {
    const modal = document.getElementById("modal");
    const tab = document.querySelector(".floating-tab");
    // Close modal if clicking outside
    if (!modal.contains(event.target) && !event.target.closest(".floating-tab")) {
      modal.classList.remove("open");
      tab.classList.remove("open");
      document.removeEventListener("click", closeModalOnOutsideClick);
      stopCloseVideo();
      deleteCloseButton()
    }
  }
  
  // Function to toggle video play/pause when clicking on the icon
  function togglePlay(icon) {
    const video = icon.previousElementSibling;
    // Play or pause video
    if (video.paused) {
      video.play();
      icon.classList.add("hidden");
      displayFullscreenButton(video); 
    } else {
      video.pause();
      icon.classList.remove("hidden");
    }
  }
  
  // Function to display fullscreen button for the video
  function displayFullscreenButton(video) {
    const fullscreenButton = document.createElement("button");
    fullscreenButton.innerHTML = "<i class='fa-solid fa-expand'></i>";
    fullscreenButton.className = "fullscreen-btn";
    fullscreenButton.onclick = () => toggleFullscreen(video);
    video.parentElement.appendChild(fullscreenButton);
  }
  
  // Function to request fullscreen for the video
  function toggleFullscreen(video) {
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    } else if (video.msRequestFullscreen) {
      video.msRequestFullscreen();
    }
  }
  
  // Function to add close button to the modal
  function addCloseButton() {
    const modal = document.getElementById("modal");
    const closeButton = document.createElement("button");
    closeButton.innerHTML='<i class="fa fa-times-circle" aria-hidden="true"></i>';
    closeButton.className = "close-btn";
    closeButton.onclick = (event) => {
      modal.classList.remove("open");
      closeButton.style.display='none';
      stopCloseVideo();
      event.stopPropagation(); // Prevent closing modal when clicking inside the button
    };
    modal.appendChild(closeButton);
  }
  // Function delete close button
  function deleteCloseButton(){
    const closeButton = document.querySelector("button.close-btn");
    closeButton.remove();
  }
  // Function to stop video when closing modal
  function stopCloseVideo() {
    const videos = modal.querySelectorAll("video");
    videos.forEach((video) => video.pause());
  }
  

  
  // Function to toggle the modal by clicking the dragBar (similar to tab functionality)
  const modal = document.querySelector('.modal-overlay');  // The modal element
  const dragBar = document.querySelector('.modal-drag-bar');  // The drag bar element
  
  // Add event listener to toggle modal when dragBar is clicked
  dragBar.addEventListener("click", toggleModal); // Toggles the modal on click of the drag bar
  
  