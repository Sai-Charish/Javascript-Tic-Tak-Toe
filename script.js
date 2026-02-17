const place = document.querySelectorAll(".placer");
const winner = document.getElementById("winner");

const ans = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [3, 4, 5],
  [6, 7, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
];

let user = true;

place.forEach((box) => {
  box.addEventListener("click", function () {
    if (box.innerText === "") {
      box.classList.add("X");
      box.innerText = "X";
      box.style.pointerEvents = "none";
      user = false;
      checkAns();

      setTimeout(callbot, 100);
    }
  });
});

function callbot() {
  let random = Math.floor(Math.random() * 9);
  if (place[random].innerText === "") {
    place[random].classList.add("O");
    place[random].innerText = "O";
    place[random].style.pointerEvents = "none";
    user = true;

    checkAns();
  } else {
    callbot;
  }
}

function checkAns() {
  ans.forEach((comb) => {
    let place0 = place[comb[0]].innerText;
    let place1 = place[comb[1]].innerText;
    let place2 = place[comb[2]].innerText;

    if (place0 !== "" && place0 === place1 && place1 === place2) {
      const winner = document.getElementById("winner");
      winner.innerText = `${place0} wins!`;
      winner.classList.add("won");
      winner.classList.add(place0);
    }
  });
}

const reset = document.querySelector(".reset");
// console.log(reset);
reset.addEventListener("click", function () {
  window.location.reload();
});
