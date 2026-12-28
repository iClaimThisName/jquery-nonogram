const levelButton = document.querySelector("#level-button");
const tutorialButton = document.querySelector("#tutorial-button");
const mapEditorButton = document.querySelector("#map-editor-button");
const backButton = document.querySelector(".back-button");

const mainMenu = document.querySelector(".main-menu");
const levelSelect = document.querySelector(".level-select");
const tutorialUI = document.querySelector(".tutorial-mode");
const editorUI = document.querySelector(".edit-mode");
const gameUI = document.querySelector(".game-mode");
const mapUI = document.querySelector(".map-container");

$(backButton).on("click", (event) => {
  $(mainMenu).removeClass("hidden");
  $(backButton).addClass("hidden");

  $(levelSelect).addClass("hidden");
  $(editorUI).addClass("hidden");
  $(gameUI).addClass("hidden");
  $(mapUI).addClass("hidden");
  $(tutorialUI).addClass("hidden");
});

$(tutorialButton).on("click", (event) => {
  $(mainMenu).addClass("hidden");
  $(backButton).removeClass("hidden");
  $(tutorialUI).removeClass("hidden");
});

$(mapEditorButton).on("click", (event) => {
  $(mainMenu).addClass("hidden");
  $(backButton).removeClass("hidden");
  $(mapUI).removeClass("hidden");
  $(editorUI).removeClass("hidden");
  newLevel();
});

$(levelButton).on("click", (event) => {
  $(mainMenu).addClass("hidden");
  $(backButton).removeClass("hidden");
  $(levelSelect).removeClass("hidden");

  levels.forEach((level) => {
    const button = document.createElement("button");
    button.textContent = level.name;
    levelSelect.append(button);
  });
});

levelSelect.querySelectorAll("button").forEach((button) =>
  button.addEventListener("click", (event) => {
    console.log(event.target.textContent);
  }),
);
