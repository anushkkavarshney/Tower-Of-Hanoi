const towers = document.querySelectorAll('.tower');
const message = document.getElementById('message');
let heldDisk = null;

// Initial setup: 3 disks on tower 0
function createDisks() {
  const tower = towers[0];
  for (let i = 3; i >= 1; i--) {
    const disk = document.createElement('div');
    disk.classList.add('disk', `disk${i}`);
    disk.dataset.size = i;
    tower.appendChild(disk);
  }
}

createDisks();

towers.forEach(tower => {
  tower.addEventListener('click', () => {
    const topDisk = tower.lastElementChild;

    if (heldDisk) {
      // Try to place the held disk
      if (!topDisk || parseInt(heldDisk.dataset.size) < parseInt(topDisk.dataset.size)) {
        tower.appendChild(heldDisk);
        heldDisk = null;
        message.textContent = '';
        checkWin();
      } else {
        message.textContent = 'Invalid move: Larger disk on smaller!';
      }
    } else {
      // Pick up the top disk
      if (topDisk) {
        heldDisk = topDisk;
        message.textContent = `Holding disk ${heldDisk.dataset.size}`;
      }
    }
  });
});

function checkWin() {
  if (towers[2].children.length === 3) {
    message.textContent = '🎉 You Won!';
  }
}
