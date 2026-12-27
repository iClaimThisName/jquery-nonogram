const levelButton = document.querySelector("#level-button");
const tutorialButton = document.querySelector("#tutorial-button");
const mapEditorButton = document.querySelector("#map-editor-button");
const backButton = document.querySelector(".back-button");

const mainMenu = document.querySelector(".main-menu");
const levelSelect = document.querySelector(".level-select");
const editorUI = document.querySelector(".edit-mode");

$(backButton).on("click", (event) => {
  $(mainMenu).removeClass("hidden");
  $(backButton).addClass("hidden");

  $(levelSelect).addClass("hidden");
  $(editorUI).addClass("hidden");
  $(levelSelect).addClass("hidden");
});

$(levelButton).on("click", (event) => {
  $(mainMenu).addClass("hidden");
  $(backButton).removeClass("hidden");
  $(levelSelect).removeClass("hidden");
});

levels.forEach((level) => {
  const button = document.createElement("button");
  button.textContent = level.name;
  levelSelect.append(button);
});
