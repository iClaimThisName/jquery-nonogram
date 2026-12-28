const map = document.querySelector(".map");
const mapContainer = document.querySelector(".map-container");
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

const createEmptyLevel = (size = 20) => {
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
  mapContainer.style.setProperty("--map-row", level.size);
  mapContainer.style.setProperty("--map-col", level.size);

  map.style.setProperty("--map-row", level.size);
  map.style.setProperty("--map-col", level.size);
  correctTileAmount = 0;

  while (map.lastChild) {
    map.removeChild(map.lastChild);
  }

  level.map.forEach((cell) => {
    const element = document.createElement("div");
    element.index = cell.index;
    if (!cell.checked) correctTileAmount++;

    $(map).append(element);
  });
};

const newLevel = (size) => {
  isEditMode = true;
  currentLevel = createEmptyLevel(size);
  printLevel(currentLevel);
};

$(map).on("click", (event) => {
  const cell = event.target;
  $(cell).toggleClass("checked");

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
