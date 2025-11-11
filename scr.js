function showMicrogliaInfo() {
  document.getElementById('popup-title').textContent = "Microglia: Cell Structure & Function";
  document.getElementById('popup-desc').textContent =
    "Microglia are the immune defenders of the brain and spinal cord. They constantly scan the environment, clean up debris, and protect neural tissue from infection and injury.";
  document.getElementById('popup-modal').style.display = 'block';
}

function showAstrocyteInfo() {
  document.getElementById('popup-title').textContent = "Astrocyte Analogy: The Cactus";
  document.getElementById('popup-desc').textContent =
    "Like a cactus with roots and branches, astrocytes have long extensions that connect and support neurons, maintaining balance and nourishment in the nervous system.";
  document.getElementById('popup-modal').style.display = 'block';
}

function closePopup() {
  document.getElementById('popup-modal').style.display = 'none';
}

window.onclick = function(event) {
  const modal = document.getElementById('popup-modal');
  if (event.target === modal) {
    closePopup();
  }
};
