// const allSquares = document.querySelectorAll(".canvas");
stringsArray = [];
stringPopulationIndex = 0;

const svgString = `
  <svg class="string-layer" xmlns="http://www.w3.org/2000/svg">
    <line x1="0" y1="0" x2="300" y2="200" stroke="red" stroke-width="2" />
  </svg>
`;
stringParent = document.getElementById("testID");


allSquares.forEach(square => {createStrings(square);});
// allSquares.forEach(square => {applyEventHandlers(square);});



function createStrings() {
  if (stringsArray.length > allSquares.length - 2) return
  var tempString = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  tempString = new DOMParser().parseFromString(svgString, "image/svg+xml").documentElement;
  stringParent.appendChild(tempString);
  stringsArray.push(tempString);
}
// string = document.createElementNS("http://www.w3.org/2000/svg", "svg")

// string = new DOMParser().parseFromString(svgString, "image/svg+xml").documentElement;


recalculateStrings();

if (document.getElementById(stringParent.id + "header")) {
  // if present, the header is where you move the DIV from:
  document.getElementById(stringParent.id + "header").onmousemove = dragMouseDown;
} else {
  // otherwise, move the DIV from anywhere inside the DIV:
  stringParent.onmousemove = dragMouseDown;
}

function dragMouseDown() {
  recalculateStrings();
}


function recalculateStrings() {
  const allPins = document.getElementsByClassName("pin");

  for (var i = 0; i < stringsArray.length; i++) {
    lines = stringsArray[i].getElementsByTagName('line');
    line = lines[0];

    // Check if you can actually draw the line
    // 12 pixel offset cuz pin is 25 pixels large
    if (lines.length > 0 && allPins[i] && allPins[i + 1]) {
      line.setAttribute("x1", allPins[i].getBoundingClientRect().x + 12);
      line.setAttribute("y1", allPins[i].getBoundingClientRect().y + 12);
      line.setAttribute("x2", allPins[i + 1].getBoundingClientRect().x + 12);
      line.setAttribute("y2", allPins[i + 1].getBoundingClientRect().y + 12);
    }
  }
// console.log(string);


// console.log(allPins);
// console.log(allPins[0].getBoundingClientRect().x);
// console.log(line.getAttribute("x1"));


}

