class Cell {
  constructor(mapWidth, index) {
    this.index = index;
    this.x = index % mapWidth;
    this.y = Math.floor(index / mapWidth);
    this.checked = false;
    this.correct;
  }
}

const createMap = (width, height) => {
  const map = [];
  map.width = width;
  map.height = height;

  for (let i = 0; i < width * height; i++) {
    map[i] = new Cell(width, i);
  }

  return map;
};

const printMap = (map) => {
  const grid = document.querySelector(".map");
  grid.style.setProperty("--map-row", map.height);
  grid.style.setProperty("--map-col", map.width);

  while (grid.lastChild) {
    grid.removeChild(grid.lastChild);
  }

  map.forEach((cell) => {
    const element = document.createElement("div");
    $(grid).append(element);
  });
};

const map1 = createMap(4, 3);
console.log(map1);
printMap(map1);

$(document.querySelector(".map")).on("click", (event) => {
  $(event.target).toggleClass("checked");
});
