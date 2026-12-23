// Make the DIV element draggable:

const allSquares = document.querySelectorAll(".canvas");
console.log(allSquares);


var elementIndex = 0;
var posArray = [
  {x: 10, y: 20},
  {x: 500, y: 10},
  {x: 500, y: 110},
  {x: 1000, y: 1000},
  {x: 10, y: 10}
];
allSquares.forEach(square => {positionInit(square);});

allSquares.forEach(square => {dragElement(square);});
// (document.getElementById("mydiv"));

function dragElement(elmnt) {
  const mouseVector = { x: 10, y: 20 };
  const position = { x: 10, y: 20 };

  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

  if (document.getElementById(elmnt.id + "header")) {
    // if present, the header is where you move the DIV from:
    document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
  } else {
    // otherwise, move the DIV from anywhere inside the DIV:
    elmnt.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    // get the mouse cursor position at startup:
    mouseVector.x = e.clientX
    mouseVector.y = e.clientY
    // pos3 = e.clientX;
    // pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    // call a function whenever the cursor moves:
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    position.x = mouseVector.x - e.clientX
    position.y = mouseVector.y - e.clientY


    mouseVector.x = e.clientX
    mouseVector.y = e.clientY

    // set the element's new position:
    elmnt.style.top = (elmnt.offsetTop - position.y) + "px";
    elmnt.style.left = (elmnt.offsetLeft - position.x) + "px";

  }

  function closeDragElement() {
    // stop moving when mouse button is released:
    document.onmouseup = null;
    document.onmousemove = null;
  }
}


function positionInit(elmnt) {
  var position = posArray[elementIndex];
  elmnt.style.top = (elmnt.offsetTop + position.y) + "px";
  elmnt.style.left = (elmnt.offsetLeft + position.x) + "px";
  elementIndex ++;
  console.log(elmnt.offsetTop, elmnt.offsetLeft);
}
