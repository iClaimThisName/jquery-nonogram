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
  const rowSets = [];
  const columnSets = [];
  let rowArray = [];
  let columnArray = [];

  mapContainer.style.setProperty("--map-row", level.size);
  mapContainer.style.setProperty("--map-col", level.size);

  map.style.setProperty("--map-row", level.size);
  map.style.setProperty("--map-col", level.size);
  correctTileAmount = 0;

  $(map).empty();

  const check = (cell, dir, arr) => {
    let previous;

    if (!cell[dir] % level.size === 0) {
      if (dir === "x") {
        previous = currentLevel.map[cell.index - 1].checked ? true : false;
      } else {
        previous = currentLevel.map[cell.index - level.size].checked
          ? true
          : false;
      }
    }

    if (cell.checked) {
      if (previous) {
        arr[arr.length - 1]++;
      } else {
        arr.push(1);
      }
    }

    if (cell[dir] === level.size - 1) {
      if (dir === "x") {
        rowSets.push(rowArray);
        rowArray = [];
      } else {
        columnSets.push(columnArray);
        columnArray = [];
      }
    }
  };

  level.map.forEach((cell) => {
    const element = document.createElement("div");
    element.index = cell.index;
    cell.checked ? $(element).addClass("debug") : correctTileAmount++;

    $(map).append(element);

    check(cell, "x", rowArray);
    check(cell, "y", columnArray);
  });

  let max = Math.max(...rowSets.map((a) => a.length));

  if (Math.max(...columnSets.map((a) => a.length)) > max) {
    max = Math.max(...columnSets.map((a) => a.length));
  }

  while (mapContainer.children.length > 2) {
    mapContainer.lastChild.remove();
  }
  mapContainer.style.setProperty("--map-num-space", max + "fr");

  columnSets.forEach((set) => {
    const div = document.createElement("div");
    $(div).addClass("map-nums");
    $(div).addClass("column");
    div.textContent = set.join(" ");
    mapContainer.append(div);
  });

  rowSets.forEach((set) => {
    const div = document.createElement("div");
    $(div).addClass("map-nums");
    div.textContent = set.join(" ");
    mapContainer.append(div);
  });
};

const newLevel = (size) => {
  isEditMode = true;
  currentLevel = createEmptyLevel(size);
  printLevel(currentLevel);
};

$(map).on("click", (event) => {
  if (event.target.index) {
    const cell = event.target;
    $(cell).toggleClass("checked");

    if (isEditMode) {
      currentLevel.map[cell.index].checked = currentLevel.map[cell.index]
        .checked
        ? false
        : true;
    } else {
      if (
        (currentLevel.map[cell.index].checked && $(cell).hasClass("checked")) ||
        (!currentLevel.map[cell.index].checked && !$(cell).hasClass("checked"))
      ) {
        correctTileAmount++;
      } else {
        correctTileAmount--;
      }
      console.log(event.target.index);
      if (correctTileAmount === currentLevel.size * currentLevel.size) {
        console.log("win!");
      }
    }
  }
});

$(document.querySelector(".save-button")).on("click", (event) => {
  currentLevel.name = nameInput.value;
  console.log(currentLevel);
});
