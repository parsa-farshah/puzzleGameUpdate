let btnMenu = document.querySelector("#btnMenu");
let subMenu = document.querySelector("#subMenu");
let congratulation = document.querySelector("#congratulation");
let divHeight = document.querySelectorAll("#boxImage>div");
let xh = 0;
let divSHeightWidth = [];

divHeight.forEach((val) => {
  xh = val.getBoundingClientRect();
  divSHeightWidth.push(xh);
});
console.log(divSHeightWidth);
let divNinewidth = divSHeightWidth[0].x;
let divNineHeight = divSHeightWidth[0].y;
let divEightWidth = divSHeightWidth[1].x;
let divEightHeight = divSHeightWidth[1].y;
let divSevenWidth = divSHeightWidth[2].x;
let divSevenHeight = divSHeightWidth[2].y;
let divSixWidth = divSHeightWidth[3].x;
let divSixHeight = divSHeightWidth[3].y;
let divFiveWidth = divSHeightWidth[4].x;
let divFiveHeight = divSHeightWidth[4].y;
let divFourWidth = divSHeightWidth[5].x;
let divFourHeight = divSHeightWidth[5].y;
let divThreeWidth = divSHeightWidth[6].x;
let divThreeHeight = divSHeightWidth[6].y;
let divTwoWidth = divSHeightWidth[7].x;
let divTwoHeight = divSHeightWidth[7].y;
let divOneWidth = divSHeightWidth[8].x;
let divOneHeight = divSHeightWidth[8].y;
console.log(divSixHeight);

console.log(divSixWidth);

// let mx = 0;
// let my = 0;
let flag = 0;
btnMenu.addEventListener("click", () => {
  subMenu.classList.toggle("hidden");
  subMenu.classList.toggle("flex");
});
let _imagesBox = document.querySelector("#imagesBox");
let _images = document.querySelectorAll(".imagesBox>img");
let width = window.innerWidth;
let height = window.innerHeight;
let firstDiv = document.querySelector("#firstDiv")
let img9 = document.querySelector("#img9")
let div2 = document.querySelector("#div2")
let img8 = document.querySelector("#img8")
let div3 = document.querySelector("#div3")
let img7 = document.querySelector("#img7")
let div4 = document.querySelector("#div4")
let img6 = document.querySelector("#img6")
let div5 = document.querySelector("#div5")
let img5 = document.querySelector("#img5")
let div6 = document.querySelector("#div6")
let img4 = document.querySelector("#img4")
let div7 = document.querySelector("#div7")
let img3 = document.querySelector("#img3")
let div8 = document.querySelector("#div8")
let img2 = document.querySelector("#img2")
let div9 = document.querySelector("#div9")
let img1 = document.querySelector("#img1")
_images.forEach((val) => {
  val.ondragstart = () => false;
  val.addEventListener("mousedown", () => {
    val.addEventListener("mousemove", para);
    val.style.zIndex = "49";
  });
  val.addEventListener("mouseup", () => {
    val.removeEventListener("mousemove", para);
    val.style.zIndex = "0";
    let status = val.getAttribute("data-numb");
    console.log(`status:${status}`);

    if (
      y > divOneHeight - 93 &&
      y < divOneHeight + 93 &&
      status == 1 &&
      divOneWidth - 57 <= x &&
      x <= divOneWidth + 57
    ) {
            div9.append(img1)
      img1.classList.add("w-full")
      img1.classList.remove("w-[100px]")
      img1.classList.add("h-full")
      img1.classList.add("h-full")
      div9.classList.add("overflow-hidden")
      img1.classList.remove("absolute")
      img1.classList.remove("top-[70%]")
      img1.classList.remove("left-[75%]")
      img1.classList.remove("myDrag")
      img1.classList.remove("h-[166px]")
      flag++;
    } else if (
      y > divTwoHeight - 93 &&
      y < divTwoHeight + 93 &&
      status == 2 &&
      divTwoWidth - 57 <= x &&
      x <= divTwoWidth + 57
    ) {
            div8.append(img2)
      img2.classList.add("w-full")
      img2.classList.remove("w-[100px]")
      img2.classList.add("h-full")
      img2.classList.add("h-full")
      div8.classList.add("overflow-hidden")
      img2.classList.remove("absolute")
      img2.classList.remove("top-[70%]")
      img2.classList.remove("left-[75%]")
      img2.classList.remove("myDrag")
      img2.classList.remove("h-[166px]")
      flag++;
    } else if (
      y > divThreeHeight - 93 &&
      y < divThreeHeight + 93 &&
      status == 3 &&
      divThreeWidth - 57 <= x &&
      x <= divThreeWidth + 57
    ) {
      div7.append(img3)
      img3.classList.add("w-full")
      img3.classList.remove("w-[100px]")
      img3.classList.add("h-full")
      img3.classList.add("h-full")
      div7.classList.add("overflow-hidden")
      img3.classList.remove("absolute")
      img3.classList.remove("top-[70%]")
      img3.classList.remove("left-[75%]")
      img3.classList.remove("myDrag")
      img3.classList.remove("h-[166px]")
      flag++;
    } else if (
      y > divFourHeight - 93 &&
      y < divFourHeight + 93 &&
      status == 4 &&
      divFourWidth - 57 <= x &&
      x <= divFourWidth + 57
    ) {
      div6.append(img4)
      img4.classList.add("w-full")
      img4.classList.remove("w-[100px]")
      img4.classList.add("h-full")
      img4.classList.add("h-full")
      div6.classList.add("overflow-hidden")
      img4.classList.remove("absolute")
      img4.classList.remove("top-[70%]")
      img4.classList.remove("left-[75%]")
      img4.classList.remove("myDrag")
      img4.classList.remove("h-[166px]")
      flag++;
    } else if (
      y > divFiveHeight - 93 &&
      y < divFiveHeight + 93 &&
      status == 5 &&
      divFiveWidth - 57 <= x &&
      x <= divFiveWidth + 57
    ) {
      div5.append(img5)
      img5.classList.add("w-full")
      img5.classList.remove("w-[100px]")
      img5.classList.add("h-full")
      img5.classList.add("h-full")
      div5.classList.add("overflow-hidden")
      img5.classList.remove("absolute")
      img5.classList.remove("top-[70%]")
      img5.classList.remove("left-[75%]")
      img5.classList.remove("myDrag")
      img5.classList.remove("h-[166px]")
      flag++;
    } else if (
      y > divSixHeight - 93 &&
      y < divSixHeight + 93 &&
      status == 6 &&
      divSixWidth - 57 <= x &&
      x <= divSixWidth + 57
    ) {
      div4.append(img6)
      img6.classList.add("w-full")
      img6.classList.remove("w-[100px]")
      img6.classList.add("h-full")
      img6.classList.add("h-full")
      div4.classList.add("overflow-hidden")
      img6.classList.remove("absolute")
      img6.classList.remove("top-[70%]")
      img6.classList.remove("left-[75%]")
      img6.classList.remove("myDrag")
      img6.classList.remove("h-[166px]")
      flag++;
    } else if (
      y > divSevenHeight - 93 &&
      y < divSevenHeight + 93 &&
      status == 7 &&
      divSevenWidth - 57 <= x &&
      x <= divSevenWidth + 57
    ) {
      div3.append(img7)
      img7.classList.add("w-full")
      img7.classList.remove("w-[100px]")
      img7.classList.add("h-full")
      img7.classList.add("h-full")
      div3.classList.add("overflow-hidden")
      img7.classList.remove("absolute")
      img7.classList.remove("top-[70%]")
      img7.classList.remove("left-[75%]")
      img7.classList.remove("myDrag")
      img7.classList.remove("h-[166px]")
      flag++;
    } else if (
      y > divEightHeight - 93 &&
      y < divEightHeight + 93 &&
      status == 8 &&
      divEightWidth - 57 <= x &&
      x <= divEightWidth + 57
    ) {
      div2.append(img8)
      img8.classList.add("w-full")
      img8.classList.remove("w-[100px]")
      img8.classList.add("h-full")
      img8.classList.add("h-full")
      div2.classList.add("overflow-hidden")
      img8.classList.remove("absolute")
      img8.classList.remove("top-[70%]")
      img8.classList.remove("left-[75%]")
      img8.classList.remove("myDrag")
      img8.classList.remove("h-[166px]")
      flag++;
    } else if (
      y > divNineHeight - 93 &&
      y < divNineHeight + 93 &&
      status == 9 &&
      divNinewidth - 57 <= x &&
      x <= divNinewidth + 57
    ) {
      console.log(val[0]);
      console.log(firstDiv);
      console.log(img9);
      firstDiv.append(img9)
      img9.classList.add("w-full")
      img9.classList.remove("w-[100px]")
      img9.classList.add("h-full")
      img9.classList.add("h-full")
      firstDiv.classList.add("overflow-hidden")
      img9.classList.remove("absolute")
      img9.classList.remove("top-[70%]")
      img9.classList.remove("left-[75%]")
      img9.classList.remove("myDrag")
      img9.classList.remove("h-[166px]")
      flag++;
    }
    console.log(flag);
    console.log(x);
    console.log(y);
    if (flag === 9) {
      congratulation.classList.remove("hidden");
      congratulation.classList.add("flex");
      setTimeout(() => {
        congratulation.classList.add("hidden");
        congratulation.classList.remove("flex");
      }, 1500);
    }
  });
});
let x;
let y;
function para(e) {
  x = e.clientX;
  y = e.clientY;
  e.target.classList.add("myDrag");
  e.target.style.top = `${y}px`;
  e.target.style.left = `${x}px`;
}
