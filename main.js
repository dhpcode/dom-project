const heading = document.querySelector('#heading');
const decrement = document.querySelector('#decrement');
const increment = document.querySelector('#increment');

let counter = 0;
heading.textContent = counter;

function updateButtons() {
  increment.disabled = counter >= 10;
  decrement.disabled = counter <= -10;
}

function updateColors() {
  if (counter > 0) {
    heading.style.color = 'green';
  } else if (counter < 0) {
    heading.style.color = 'red';
  } else {
    heading.style.color = 'black';
  }
}

function render() {
  heading.textContent = counter;
  updateButtons();
  updateColors();
}

//buttons clicked

decrement.addEventListener('click', () => {
  if (counter > -10) {
    counter--;
    // heading.textContent = counter;
    // updateButtons();
    // updateColors();
    render();
  }
})

increment.addEventListener('click', () => {
  if (counter < 10) {
    counter++;
    // heading.textContent = counter;
    // updateButtons();
    // updateColors();
    render();
  }
})



//buttons practice
//buttons practice
//buttons practice

const buttons = document.querySelectorAll('.btn');
console.log(buttons);

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(button => button.classList.remove('active'));

    btn.classList.add('active');
  })
})