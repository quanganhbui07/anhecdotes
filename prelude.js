const film = document.querySelector('#preview video');
const playButton = document.querySelector('#preview button');

function restoreControls() {
    playButton.hidden = true;
    film.controls = true;
}

film.controls = false;
playButton.hidden = false;
playButton.addEventListener('click', () => {
    restoreControls();
    film.focus();
    film.play().catch(restoreControls);
});
film.addEventListener('play', restoreControls);
film.addEventListener('error', restoreControls, true);
