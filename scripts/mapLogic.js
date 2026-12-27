class Cell {
  constructor(mapWidth, index) {
    this.index = index;
    this.x = index % mapWidth;
    this.y = Math.floor(index / mapWidth);
    this.checked = false;
  }
}

const createEmptyLevel = (size = 5) => {
  const level = {
    name: "empty",
    width: size,
    height: size,
    map: [],
  };

  for (let i = 0; i < size * size; i++) {
    level.map[i] = new Cell(size, i);
  }

  return level;
};

const printEmptyLevel = (level) => {
  const grid = document.querySelector(".map");
  grid.style.setProperty("--map-row", level.height);
  grid.style.setProperty("--map-col", level.width);

  while (grid.lastChild) {
    grid.removeChild(grid.lastChild);
  }

  level.map.forEach((cell) => {
    const element = document.createElement("div");
    element.pos = cell.x + "," + cell.y;
    element.index = cell.index;
    $(grid).append(element);
  });
};

const newLevel = (size) => {
  currentLevel = createEmptyLevel(size);
  printEmptyLevel(currentLevel);
};

newLevel(20);

$(document.querySelector(".map")).on("click", (event) => {
  const cell = event.target;

  $(cell).toggleClass("checked");
  console.log("pos: " + cell.pos);
  console.log("index: " + cell.index);
  currentLevel.map[cell.index].checked = currentLevel.map[cell.index].checked
    ? false
    : true;
});

$(document.querySelector(".save-button")).on("click", (event) => {
  console.log(currentLevel);
});
