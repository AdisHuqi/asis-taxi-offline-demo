// Distances along a fictional coastal route, in kilometres.
const stops = new Map([['Harbor Square', 0], ['Old Town Gate', 3], ['Coastal Park', 8]]);
const steps = [
  ['Ready to book', 'Request demo ride'],
  ['Ride requested', 'Accept as demo driver'],
  ['Driver assigned', 'Simulate pickup'],
  ['Ride in progress', 'Simulate drop-off'],
  ['Ride complete', 'Book another ride']
];
const pickup = document.querySelector('#pickup');
const dropoff = document.querySelector('#dropoff');
const advance = document.querySelector('#advance');
const cancel = document.querySelector('#cancel');
const estimate = document.querySelector('#estimate');
let step = 0;
for (const name of stops.keys()) {
  pickup.add(new Option(name));
  dropoff.add(new Option(name));
}
dropoff.selectedIndex = 1;

function render() {
  const distance = Math.abs(stops.get(pickup.value) - stops.get(dropoff.value));
  estimate.textContent = distance
    ? `Demo estimate · ${distance} km · ${200 + distance * 80} ALL`
    : 'Choose a different drop-off.';
  pickup.disabled = dropoff.disabled = step !== 0;
  advance.disabled = distance === 0;
  cancel.hidden = step !== 1 && step !== 2;
  document.querySelector('#status').textContent = steps[step][0];
  advance.textContent = steps[step][1];
}
advance.onclick = () => {
  step = (step + 1) % steps.length;
  render();
};
cancel.onclick = () => {
  step = 0;
  render();
  document.querySelector('#status').textContent = 'Ride cancelled';
  advance.focus();
};
pickup.onchange = dropoff.onchange = render;
render();
