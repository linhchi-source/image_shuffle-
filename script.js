const img_block = document.getElementsByClassName("img_block");
const img = document.getElementsByTagName("img");
const show = document.getElementById("show");
const hide = document.getElementById("hide");
const play = document.getElementById("play");
const shuffle = document.getElementById("shuffle");
const span = document.getElementsByTagName("span");
// const imgBlocks = document.querySelectorAll(".img_block");
// const imgs = document.querySelectorAll("img");
// const showBtn = document.getElementById("show");
// const hideBtn = document.getElementById("hide");
// const playBtn = document.getElementById("play");
// const shuffleBtn = document.getElementById("shuffle");
// const spans = document.querySelectorAll("span");

window.onload = function () {
  //in onload there are some func?
  //hide and appear img when click
  //show and hide whatever img I click, so what the i++ for
  for (let i = 0; i < img_block.length; i++) {
    img_block[i].addEventListener("click", function () {
      // if (img_block[i].classList.contains("image")) {
      //   img_block[i].classList.remove("image");
      //   img[i].style.display = "none";
      //   img_block[i].classList.add("non_image");
      //   img_block[i].style.backgroundColor = "tomato";
      // } else if (img_block[i].classList.contains("non_image")) {
      //   img_block[i].classList.remove("non_image");
      //   img_block[i].classList.add("image");
      //   img_block[i].style.backgroundColor = "white";
      //   img[i].style.display = "block";
      // }
      img_block[i].classList.toggle("image");
      img_block[i].classList.toggle("non_image");
      img[i].style.display = img_block[i].classList.contains("image")
        ? "block"
        : "none";
      img_block[i].style.backgroundColor = img_block[i].classList.contains(
        "image"
      )
        ? "white"
        : "tomato";
    });
  }
  //show img when click
  //show btn
  show.addEventListener("click", function () {
    for (let i = 0; i < img_block.length; i++) {
      if (img_block[i].classList.contains("non_image")) {
        img_block[i].classList.remove("non_image");
        img_block[i].classList.add("image");
        img_block[i].style.backgroundColor = "white";
        img[i].style.display = "block";
      }
    }
  });
  //hide all when click
  hide.addEventListener("click", function () {
    for (let i = 0; i < img_block.length; i++) {
      if (img_block[i].classList.contains("image")) {
        img_block[i].classList.remove("image");
        img_block[i].classList.add("non_image");
        // img_block[i].style.backgroundColor = "white";
        img[i].style.display = "none";
        img_block[i].style.backgroundColor = "tomato";
      }
    }
  });

  //add tick when click play
  play.addEventListener("click", function () {
    for (let i = 0; i < span.length; i++) {
      span[i].style.display = "block";
    }
  });
  function checkMatch() {
    let arr = [];
    //if click span, element has clikc and increase click score
    for (let i = 0; i < span.length; i++) {
      span[i].addEventListener("click", function (e) {
        e.stopPropagation();
        //push to arr
        arr.push(img_block[i]);
        console.log(arr[i]);
        //compare 2 item
        if (arr.length == 2) {
          const classes1 = Array.from(arr[0].classList).sort();
          const classes2 = Array.from(arr[1].classList).sort();
          //if match
          if (JSON.stringify(classes1) == JSON.stringify(classes2)) {
            arr[0].style.display = "none";
            arr[1].style.display = "none";
          }
          arr.length = 0;
          //if not match
        }
      });
    }
  }
  checkMatch();
  shuffle.addEventListener("click", function () {
    //if order is 8=>1

    for (let i = 0; i < img_block.length; i++) {
      let currentOrder = parseInt(getComputedStyle(img_block[i]).order);
      if (currentOrder === 8) {
        img_block[i].style.order = "1";
      } else {
        img_block[i].style.order = (currentOrder + 1).toString();
      }
    }
    //else +1
  });
};
