console.log(document.getElementById('string-3').textContent);
console.log(document.getElementById('string-5').textContent);
console.log(document.getElementById('string-2').textContent);
console.log(document.getElementById('string-6').textContent);
console.log(document.getElementById('string-4').textContent);
console.log(document.getElementById('string-1').textContent);

const elements = document.querySelectorAll(".element");
for (let i = 0; i < elements.length; i++){
    elements[i].style.color = i < 3 ? "red" : "green";
}


const container = document.getElementById('container');
for (let i = 1; i <= 5; i++){
  const div = document.createElement('div');
  div.classList.add('element');
  div.textContent = `Element ${i}`;
  container.appendChild(div);
}
