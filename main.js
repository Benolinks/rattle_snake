window.onload = function () {
  var snake = document.getElementById("snake");
  var score = document.getElementById("score");
  var food = document.getElementById("food");
  var border = document.getElementById("border");
  var btn = document.getElementById("btn");
  var reset = document.getElementById("reset");
  var up_movement = document.getElementById("up_movement");
  var left_movement = document.getElementById("left_movement");
  var down_movement = document.getElementById("down_movement");
  var right_movement = document.getElementById("right_movement");

//   sounds from google actions 
  var eatSound = new Audio(
    "https://actions.google.com/sounds/v1/cartoon/pop.ogg"
  );
  var crashSound = new Audio(
    "https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg"
  );

  var head;
  var newHead;
  var value = 0;

  var topposition = 150;
  var leftposition = 150;
  var steps = 3;
  var direction = "";
  var positions = [{ x: leftposition, y: topposition }];

  // random food position (mobile adjusted)
  var foodpositiontop = Math.floor(Math.random() * (380 - 8)) + 8;
  var foodpositionleft = Math.floor(Math.random() * (300 - 8)) + 8;
  food.style.top = foodpositiontop + "px";
  food.style.left = foodpositionleft + "px";

  up_movement.addEventListener("click", () => {
    direction = "up";
    topposition -= steps;
    snake.style.top = topposition + "px";
    snake.style.transition = "transform 0.2s ease";
    snake.style.transform = "rotate(-90deg)";
  });

  down_movement.addEventListener("click", () => {
    direction = "down";
    topposition += steps;
    snake.style.top = topposition + "px";
    snake.style.transition = "transform 0.2s ease";
    snake.style.transform = "rotate(90deg)";
  });

  left_movement.addEventListener("click", () => {
    direction = "left";
    leftposition -= steps;
    snake.style.left = leftposition + "px";
    snake.style.transition = "transform 0.2s ease";
    snake.style.transform = "rotate(180deg)";
  });

  right_movement.addEventListener("click", () => {
    direction = "right";
    leftposition += steps;
    snake.style.left = leftposition + "px";
    snake.style.transition = "transform 0.2s ease";
    snake.style.transform = "rotate(0deg)";
  });

  document.addEventListener("keydown", (event) => {
    var head = positions[0];
    var newHead = { x: leftposition, y: topposition };

    if (event.key === "ArrowUp") {
      direction = "up";
      topposition -= steps;
      snake.style.top = topposition + "px";
      snake.style.transition = "transform 0.2s ease";
      snake.style.transform = "rotate(-90deg)";
    } else if (event.key === "ArrowDown") {
      direction = "down";
      topposition += steps;
      snake.style.top = topposition + "px";
      snake.style.transition = "transform 0.2s ease";
      snake.style.transform = "rotate(90deg)";
    } else if (event.key === "ArrowLeft") {
      direction = "left";
      leftposition -= steps;
      snake.style.left = leftposition + "px";
      snake.style.transition = "transform 0.2s ease";
      snake.style.transform = "rotate(180deg)";
    } else if (event.key === "ArrowRight") {
      direction = "right";
      leftposition += steps;
      snake.style.left = leftposition + "px";
      snake.style.transition = "transform 0.2s ease";
      snake.style.transform = "rotate(0deg)";
    }

    positions.unshift({ x: leftposition, y: topposition });
    if (positions.length > document.querySelectorAll(".segment").length + 1)
      positions.pop();
  });

  setInterval(() => {
    if (!direction) return;

    if (direction === "up") topposition -= steps;
    else if (direction === "down") topposition += steps;
    else if (direction === "left") leftposition -= steps;
    else if (direction === "right") leftposition += steps;

    snake.style.top = topposition + "px";
    snake.style.left = leftposition + "px";

    positions.unshift({ x: leftposition, y: topposition });
    if (positions.length > document.querySelectorAll(".segment").length + 1) {
      positions.pop();
    }

    const segments = document.querySelectorAll(".segment");
    segments.forEach((seg, i) => {
      if (positions[i + 1]) {
        seg.style.left = positions[i + 1].x + "px";
        seg.style.top = positions[i + 1].y + "px";
      }
    });
  }, 100);

  function isTouching(a, b) {
    var A = a.getBoundingClientRect();
    var B = b.getBoundingClientRect();
    return !(
      A.bottom < B.top ||
      A.top > B.bottom ||
      A.right < B.left ||
      A.left > B.right
    );
  }

  setInterval(() => {
    if (isTouching(snake, food)) {
        eatSound.play();
      score.innerText = "Score: " + (value += 1);

      let tailPos;
      const segments = document.querySelectorAll(".segment");
      if (segments.length > 0) {
        const lastSeg = segments[segments.length - 1];
        tailPos = {
          x: parseInt(lastSeg.style.left),
          y: parseInt(lastSeg.style.top),
        };
      } else {
        tailPos = { x: leftposition, y: topposition };
      }

      const segment = document.createElement("div");
      segment.classList.add("segment");
      segment.style.left = tailPos.x + "px";
      segment.style.top = tailPos.y + "px";
      border.appendChild(segment);

      positions.push({ x: tailPos.x, y: tailPos.y });

      var foodpositiontop = Math.floor(Math.random() * (380 - 8)) + 8;
      var foodpositionleft = Math.floor(Math.random() * (300 - 8)) + 8;
      food.style.top = foodpositiontop + "px";
      food.style.left = foodpositionleft + "px";
    }
  }, 100);

  btn.addEventListener("click", () => {
    alert("Press Ok to Continue");
  });

  reset.addEventListener("click", () => {
    window.location.reload();
  });

  setInterval(() => {
    if (
      topposition < 8 ||
      topposition > 380 ||
      leftposition < 8 ||
      leftposition > 300
    ) {

        crashSound.play();
        var message = "Game Over! Your final score is: " + value;
       
        this.speechSynthesis.speak(new SpeechSynthesisUtterance(message));
      alert("Game Over! \nYour final score is: " + value);
      window.location.reload();
    }
  }, 100);
};
