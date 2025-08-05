let current = 0;
const lights = ['redLight', 'yellowLight', 'greenLight'];

function changeLight() {
  // Turn off all lights
  lights.forEach(id => document.getElementById(id).classList.remove('on'));

  // Turn on the current light
  const currentLight = document.getElementById(lights[current]);
  currentLight.classList.add('on');

  // Move to the next light
  current = (current + 1) % lights.length;
}
