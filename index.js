// Variables
let gameOver = true;
let keysActive = true;
let simonOrder = [];
let userOrder = [];
let level = 1;
let interval = 800;
let highscore = 0;
let highscoreTxt = $("#highscore-title");
const colors = ["green", "red", "yellow", "blue"];
const green = $("#green");
const red = $("#red");
const yellow = $("#yellow");
const blue = $("#blue");

const greenAudio = new Audio("./sounds/green.mp3");
const redAudio = new Audio("./sounds/red.mp3");
const yellowAudio = new Audio("./sounds/yellow.mp3");
const blueAudio = new Audio("./sounds/blue.mp3");
const wrongAudio = new Audio("./sounds/wrong.mp3");

const getColorAudio = function (color) {
  switch (color) {
    case "green":
      return greenAudio.play();
    case "red":
      return redAudio.play();
    case "yellow":
      return yellowAudio.play();
    case "blue":
      return blueAudio.play();
  }
};

const pressAnimation = function (color) {
  const button = $("#" + color);
  button.addClass("pressed");
  setTimeout(() => {
    button.removeClass("pressed");
  }, 200);
};

const deactivateButtons = function () {
  $(".btn").addClass("disabled");
};
const activateButtons = function () {
  $(".btn").removeClass("disabled");
};

/* OLD VERSION */
// const simonPressedColor = function () {
//   $("#level-title").text(`LEVEL ${level++}`);

//   const color = colors[Math.floor(Math.random() * 4)];
//   console.log(`color ${color} pressed`);

//   pressAnimation(color);
//   getColorAudio(color);

//   simonTurn == false;
//   userTurn == true;
//   simonOrder.push(color);
//   console.log(`Simon has said to press: ${simonOrder}`);
//   checkUserInput();
// };

/* UPGRADE */
const simonPressedColor2 = function () {
  if (gameOver === false) {
    $("#level-title").text(`LEVEL ${level} - SIMON SAYS:`);
    const color = colors[Math.floor(Math.random() * 4)];
    simonOrder.push(color);

    simonOrder.forEach((color, index) => {
      setTimeout(() => {
        pressAnimation(color);
        getColorAudio(color);
      }, interval * index);
    });
    console.log(simonOrder);
  }
};

function checkUserInput() {
  if (level > highscore) {
    highscore = level;
  }
  const lastIndex = userOrder.length - 1;
  for (let i = 0; i <= lastIndex; i++) {
    if (userOrder[i] !== simonOrder[i]) {
      wrongAudio.play();
      $("body").addClass("game-over");
      $("#level-title").text("WRONG!! PRESS ANY KEY TO START...");
      highscoreTxt.text(`HIGHSCORE: ${highscore}`);
      userOrder = [];
      simonOrder = [];
      level = 0;
      interval = 800;
      gameOver = true;
      keysActive = true;
      deactivateButtons();
    }
  }

  if (userOrder.length === simonOrder.length) {
    if (level >= 2) {
      interval = interval - level * 10;
      if (interval <= 450) {
        interval = 450;
      }
      console.log(interval);
      setTimeout(() => {
        $("#level-title").text("WELL DONE! NOW FASTER!!");
      }, 200);
    }
    userOrder = [];
    setTimeout(() => {
      simonPressedColor2();
    }, 1000);
    level++;
  }
}

// START GAME
deactivateButtons();
$(document).keypress(function () {
  if (!keysActive) return;
  gameOver = false;
  keysActive = false;
  $("body").removeClass("game-over");
  activateButtons();
  simonPressedColor2();
});
// USER TURN
$(".btn").click(function () {
  const clickedId = $(this).attr("id");
  pressAnimation(clickedId);
  getColorAudio(clickedId);
  userOrder.push(clickedId);
  checkUserInput();
});
