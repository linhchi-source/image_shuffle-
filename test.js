window.onload = function () {
  const imgBlocks = document.querySelectorAll(".img_block");
  const imgs = document.querySelectorAll("img");
  const spans = document.querySelectorAll("span");

  const showBtn = document.getElementById("show");
  const hideBtn = document.getElementById("hide");
  const playBtn = document.getElementById("play");
  const shuffleBtn = document.getElementById("shuffle");

  // 🔧 Helper: update visibility of image and its container
function setImageVisibility(block, visible) {
    //choose any img 
  const img = block.querySelector("img");

  block.classList.remove(visible ? "non_image" : "image");
  block.classList.add(visible ? "image" : "non_image");

  block.style.backgroundColor = visible ? "white" : "tomato";
  img.style.display = visible ? "block" : "none";
}


  // 🔧 Helper: apply an action to all image blocks
  //visible = true
function updateImages(visible) {
  const targetClass = visible ? "non_image" : "image";
//choose any block 
  imgBlocks.forEach(block => {
    if (block.classList.contains(targetClass)) {
      setImageVisibility(block, visible);
    }
  });
}


  // 🔧 Helper: set span display
  function setSpanDisplay(display) {
    spans.forEach(span => span.style.display = display);
  }

  // 🔧 Helper: shuffle image blocks by order
  function shuffleOrder() {
    imgBlocks.forEach(block => {
      let currentOrder = parseInt(getComputedStyle(block).order) || 0;
      let nextOrder = (currentOrder === 8) ? 1 : currentOrder + 1;
      block.style.order = nextOrder.toString();
    });
  }

  // 📌 Event Listeners for buttons
  showBtn.addEventListener("click", () => updateImages(true));
  hideBtn.addEventListener("click", () => updateImages(false));
  playBtn.addEventListener("click", () => setSpanDisplay("block"));
  shuffleBtn.addEventListener("click", shuffleOrder);
};
