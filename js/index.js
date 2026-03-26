document.querySelectorAll('.favorite').forEach(function (heart) {
    heart.addEventListener('click', function () {
        this.classList.toggle('active');
    });
});