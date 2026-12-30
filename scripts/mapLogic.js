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

  $(map).empty();
  correctTileAmount = 0;

  const rowSets = [];
  let rowArray = [];
  const columnSets = [];
  for (let i = 0; i < level.size; i++) {
    columnSets.push([]);
  }

  const check = (cell, dir) => {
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
        if (dir === "x") rowArray[rowArray.length - 1]++;
        if (dir === "y") columnSets[cell.x][columnSets[cell.x].length - 1]++;
      } else {
        if (dir === "x") rowArray.push(1);
        if (dir === "y") columnSets[cell.x].push(1);
      }
    }

    if (cell[dir] === level.size - 1 && dir === "x") {
      rowSets.push(rowArray);
      rowArray = [];
    }
  };

  level.map.forEach((cell) => {
    const element = document.createElement("div");
    element.index = cell.index;
    cell.checked ? $(element).addClass("debug") : correctTileAmount++;

    $(map).append(element);

    check(cell, "x");
    check(cell, "y");
  });

  let max = Math.max(...rowSets.map((a) => a.length));

  if (Math.max(...columnSets.map((a) => a.length)) > max) {
    max = Math.max(...columnSets.map((a) => a.length));
  }

  while (mapContainer.children.length > 2) {
    mapContainer.lastChild.remove();
  }
  if (max > 0) {
    mapContainer.style.setProperty("--map-num-space", max + "fr");
  } else {
    mapContainer.style.setProperty("--map-num-space", "0");
  }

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

      if (correctTileAmount === currentLevel.size * currentLevel.size) {
        document.documentElement.style.setProperty("--visibility", "hidden");
        document.documentElement.style.setProperty(
          "--cell-border",
          "rgba(255, 255, 255, 0)",
        );
        mapContainer.style.setProperty("--map-num-space", "0");

        $(debugButton).addClass("hidden");
        $(winButton).removeClass("hidden");
        console.log("win!");
      }
    }
  }
});
