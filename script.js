/**
 * script.js (Optional)
 * * This file is not strictly necessary for a static CV design.
 * It would be used for interactive features such as:
 * 1. Toggling dark/light mode.
 * 2. Handling responsive navigation (if this were a web page).
 * 3. Opening a modal with extra information when the info icon is clicked.
 * * Example of a minimal functional script:
 * * document.querySelector('.info-icon').addEventListener('click', function() {
 * alert('This CV is designed for a modern, UI/UX-friendly look, with a focus on Information Technology skills.');
 * });
 * */

document.addEventListener('DOMContentLoaded', function () {
    const checkbox = document.getElementById('checkbox');
    checkbox.addEventListener('change', function () {
        document.body.classList.toggle('dark-mode', checkbox.checked);
    });
});