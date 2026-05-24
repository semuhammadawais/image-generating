const btn1 = document.querySelector(".btn");
const container = document.querySelector(".container");

btn1.addEventListener("click", () => {
  imgnum = 6;
  newImg();
});

function newImg() {
  for (let i = 1; i <= imgnum; i++) {
    let updateImg = document.createElement("img");
    updateImg.src = `https://picsum.photos/300/300?random=${Math.floor(
      Math.random() * 1000
    )}`;
    container.appendChild(updateImg);
  }
}
