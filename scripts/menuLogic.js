const levelButton = document.querySelector("#level-button");
const tutorialButton = document.querySelector("#tutorial-button");
const mapEditorButton = document.querySelector("#map-editor-button");
const backButton = document.querySelector(".back-button");
const debugButton = document.querySelector(".debug-button");
const saveButton = document.querySelector(".save-button");
const winButton = document.querySelector(".win-message");

const mainMenu = document.querySelector(".main-menu");
const header = document.querySelector(".header");
const levelSelect = document.querySelector(".level-select");
const tutorialUI = document.querySelector(".tutorial-mode");
const editorUI = document.querySelector(".edit-mode");
const gameUI = document.querySelector(".game-mode");
const mapUI = document.querySelector(".map-container");

let isDebugMode = false;

$(backButton).on("click", (event) => {
  nameInput.value = "";
  document.documentElement.style.setProperty("--visibility", "visible");
  document.documentElement.style.setProperty(
    "--cell-border",
    "rgba(255, 255, 255, 0.75)",
  );
  $(winButton).addClass("hidden");

  $(mainMenu).removeClass("hidden");
  $(header).removeClass("hidden");
  $(backButton).addClass("hidden");
  $(debugButton).addClass("hidden");

  $(levelSelect).addClass("hidden");
  $(editorUI).addClass("hidden");
  $(gameUI).addClass("hidden");
  $(mapUI).addClass("hidden");
  $(tutorialUI).addClass("hidden");
});

$(winButton).on("click", (event) => {
  nameInput.value = "";
  document.documentElement.style.setProperty("--visibility", "visible");
  document.documentElement.style.setProperty(
    "--cell-border",
    "rgba(255, 255, 255, 0.75)",
  );
  $(winButton).addClass("hidden");

  $(mainMenu).removeClass("hidden");
  $(header).removeClass("hidden");
  $(backButton).addClass("hidden");
  $(debugButton).addClass("hidden");

  $(levelSelect).addClass("hidden");
  $(editorUI).addClass("hidden");
  $(gameUI).addClass("hidden");
  $(mapUI).addClass("hidden");
  $(tutorialUI).addClass("hidden");
});

$(tutorialButton).on("click", (event) => {
  $(mainMenu).addClass("hidden");
  $(header).addClass("hidden");
  $(backButton).removeClass("hidden");
  $(tutorialUI).removeClass("hidden");
});

$(mapEditorButton).on("click", (event) => {
  $(mainMenu).addClass("hidden");
  $(header).addClass("hidden");
  $(backButton).removeClass("hidden");
  $(mapUI).removeClass("hidden");
  $(editorUI).removeClass("hidden");
  newLevel();
});

$(saveButton).on("click", (event) => {
  currentLevel.name = nameInput.value;
  levels.push(currentLevel);
  console.log(currentLevel);
  nameInput.value = "";

  $(mainMenu).removeClass("hidden");
  $(header).removeClass("hidden");
  $(backButton).addClass("hidden");
  $(debugButton).addClass("hidden");

  $(levelSelect).addClass("hidden");
  $(editorUI).addClass("hidden");
  $(gameUI).addClass("hidden");
  $(mapUI).addClass("hidden");
  $(tutorialUI).addClass("hidden");
});

$(levelButton).on("click", (event) => {
  $(mainMenu).addClass("hidden");
  $(header).addClass("hidden");
  $(backButton).removeClass("hidden");
  $(levelSelect).removeClass("hidden");

  $(levelSelect).empty();

  levels.forEach((level) => {
    const button = document.createElement("button");
    button.textContent = level.name;

    $(button).on("click", (event) => {
      $(levelSelect).addClass("hidden");
      $(backButton).removeClass("hidden");
      $(mapUI).removeClass("hidden");
      $(debugButton).removeClass("hidden");

      const lvl = levels.find((item) => item.name === event.target.textContent);
      currentLevel = lvl;
      printLevel(lvl);
    });
    levelSelect.append(button);
  });
});

$(debugButton).on("click", (event) => {
  if (!isDebugMode) {
    document.documentElement.style.setProperty(
      "--debug",
      "rgba(255, 0, 0, 0.4)",
    );
    isDebugMode = true;
  } else {
    document.documentElement.style.setProperty(
      "--debug",
      "rgba(255, 0, 0, 0.0)",
    );
    isDebugMode = false;
  }
});
