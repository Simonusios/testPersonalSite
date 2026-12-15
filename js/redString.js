
string = document.createElementNS("http://www.w3.org/2000/svg", "svg")

const svgString = `
  <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
    <line x1="0" y1="0" x2="300" y2="200" stroke="red" stroke-width="2" />
  </svg>
`;
string = new DOMParser().parseFromString(svgString, "image/svg+xml").documentElement;


stringParent = document.getElementById("testID");
stringParent.appendChild(string);
recalculateString();

if (document.getElementById(stringParent.id + "header")) {
  // if present, the header is where you move the DIV from:
  document.getElementById(stringParent.id + "header").onmousemove = dragMouseDown;
} else {
  // otherwise, move the DIV from anywhere inside the DIV:
  stringParent.onmousemove = dragMouseDown;
}

function dragMouseDown() {
  recalculateString();
}


function recalculateString() {
console.log(string);

lines = string.getElementsByTagName('line');
line = lines[0];

const allPins = document.getElementsByClassName("pin");
// console.log(allPins);
// console.log(allPins[0].getBoundingClientRect().x);
// console.log(line.getAttribute("x1"));

line.setAttribute("x1", allPins[0].getBoundingClientRect().x);
line.setAttribute("y1", allPins[0].getBoundingClientRect().y);
line.setAttribute("x2", allPins[1].getBoundingClientRect().x);
line.setAttribute("y2", allPins[1].getBoundingClientRect().y);

}

