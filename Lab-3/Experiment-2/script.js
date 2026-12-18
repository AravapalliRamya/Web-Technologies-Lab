
const header = document.getElementById('header');

const title = document.getElementById('title');

const excerpt = document.getElementById('excerpt');

const profile_img = document.getElementById('profile_img');

const name = document.getElementById('name');

const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');

const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

// Load actual content after 2.5 seconds
setTimeout(getData, 2500);

function getData() {

    // Load header image
    header.innerHTML = `
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2GB1ALVYjJKfV7rpasV2kYcYAeiJOxp7CtYXeJNtF8g&s=10"
        alt="Laptop on a desk">
    `;

    // Load title
    title.innerHTML = 'Lake Image';

    // Load description
    excerpt.innerHTML =
        'The image shows a beautiful lake surrounded by green forests and rocky mountains.';

    // Load author profile image
    profile_img.innerHTML = `
        <img src="https://i.pravatar.cc/150?img=12"
        alt="John Doe">
    `;

    // Load author name
    name.innerHTML = 'John Doe';

    // Load date
    date.innerHTML = 'Oct 08, 2020';

    // Remove skeleton background animation
    animated_bgs.forEach((bg) => {
        bg.classList.remove('animated-bg');
    });

    animated_bg_texts.forEach((bg) => {
        bg.classList.remove('animated-bg-text');
    });

}
