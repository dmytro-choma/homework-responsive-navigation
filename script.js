
function toggleSidebar(button) {
  const toggleBtn = document.getElementById('toggle-btn');
  const sidebar = document.getElementById('sidebar');

  sidebar.classList.toggle('close');
  toggleBtn.classList.toggle('rotate');
}

function toggleDropdown(button) {
  const dropdown = document.querySelector('.dropdown-content');
  const arrow = document.querySelector('.arrow');
  dropdown.classList.toggle('show');
  arrow.classList.toggle('rotate');
}