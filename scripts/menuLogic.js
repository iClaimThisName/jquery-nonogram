const levelButton = $("#level-button").get(0);
const tutorialButton = $("#tutorial-button").get(0);
const mapEditorButton = $("#map-editor-button").get(0);
const backButton = $(".back-button").get(0);
const debugButton = $(".debug-button").get(0);
const saveButton = $(".save-button").get(0);
const winButton = $(".win-message").get(0);

const mainMenu = $(".main-menu").get(0);
const header = $(".header").get(0);
const levelSelect = $(".level-select").get(0);
const tutorialUI = $(".tutorial-mode").get(0);
const editorUI = $(".edit-mode").get(0);
const gameUI = $(".game-mode").get(0);
const mapUI = $(".map-container").get(0);

let isDebugMode = false;

$(backButton).on("click", (event) => {
  nameInput.value = "";
  $(":root")[0].style.setProperty("--visibility", "visible");
  $(":root")[0].style.setProperty("--cell-border", "rgba(255, 255, 255, 0.75)");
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
  $(":root")[0].style.setProperty("--visibility", "visible");
  $(":root")[0].style.setProperty("--cell-border", "rgba(255, 255, 255, 0.75)");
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

  isEditMode = false;

  levels.forEach((level) => {
    const button = $("<button>")[0];
    $(button).text(level.name);

    $(button).on("click", (event) => {
      $(levelSelect).addClass("hidden");
      $(backButton).removeClass("hidden");
      $(mapUI).removeClass("hidden");
      $(debugButton).removeClass("hidden");

      const lvl = levels.find((item) => item.name === $(event.target).text());
      currentLevel = lvl;
      printLevel(lvl);
    });
    levelSelect.append(button);
  });
});

$(debugButton).on("click", (event) => {
  if (!isDebugMode) {
    $(":root")[0].style.setProperty("--debug", "rgba(255, 0, 0, 0.4)");
    isDebugMode = true;
  } else {
    $(":root")[0].style.setProperty("--debug", "rgba(255, 0, 0, 0.0)");
    isDebugMode = false;
  }
});
