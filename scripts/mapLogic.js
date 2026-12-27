const map = document.querySelector(".map");
const nameInput = document.querySelector(".level-name");
let isEditMode = false;
let correctTileAmount = 0;

class Cell {
  constructor(mapSize, index) {
    this.index = index;
    this.x = index % mapSize;
    this.y = Math.floor(index / mapSize);
    this.checked = false;
  }
}

const createEmptyLevel = (size = 5) => {
  const level = {
    name: "empty",
    size: size,
    map: [],
  };

  for (let i = 0; i < size * size; i++) {
    level.map[i] = new Cell(size, i);
  }

  return level;
};

const printLevel = (level) => {
  const grid = document.querySelector(".map");
  grid.style.setProperty("--map-row", level.size);
  grid.style.setProperty("--map-col", level.size);
  correctTileAmount = 0;

  while (grid.lastChild) {
    grid.removeChild(grid.lastChild);
  }

  level.map.forEach((cell) => {
    const element = document.createElement("div");
    element.index = cell.index;
    if (!cell.checked) correctTileAmount++;

    $(grid).append(element);
  });
};

const newLevel = (size) => {
  isEditMode = true;
  currentLevel = createEmptyLevel(size);
  printLevel(currentLevel);
};

let selectedLevel = "checkers";
currentLevel = levels.find((level) => level["name"] === selectedLevel);
printLevel(currentLevel);

$(map).on("click", (event) => {
  const cell = event.target;
  $(cell).toggleClass("checked");
  console.log(cell.index);

  if (isEditMode) {
    currentLevel.map[cell.index].checked ? false : true;
  } else {
    if (
      (currentLevel.map[cell.index].checked && $(cell).hasClass("checked")) ||
      (!currentLevel.map[cell.index].checked && !$(cell).hasClass("checked"))
    ) {
      correctTileAmount++;
    } else {
      correctTileAmount--;
    }
    console.log(correctTileAmount);
    if (correctTileAmount === currentLevel.size * currentLevel.size) {
      console.log("win!");
    }
  }
});

$(document.querySelector(".save-button")).on("click", (event) => {
  currentLevel.name = nameInput.value;
  console.log(currentLevel);
});
