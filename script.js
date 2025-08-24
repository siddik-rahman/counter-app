

// initialize
let count = 0;
// Select elements
const value = document.querySelector('#value');
const btns = document.querySelectorAll('.btn');

// listen for click events
btns.forEach(btn => {
  btn.addEventListener('click', e => {
  
    const styles = e.currentTarget.classList;
 // Change the count
    if (styles.contains('decrease')) count--;
    else if (styles.contains('increase')) count++;
    else count = 0;

    // Change the color
    value.style.color = count > 0 ? 'green' : count < 0 ? 'red' : 'blue';

    // Change the text
    value.textContent = count;
  });
});