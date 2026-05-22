const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

// Création des slides en créant une img pour chaque élément du tableau : //
slides.forEach(slide => {
	const img = document.createElement('img');
	img.src = `./assets/images/slideshow/${slide.image}`;
	img.classList.add('banner-img')
	document.querySelector('#banner').appendChild(img)
})

// Création des dots pour chaque slide //
const dots = document.querySelector('.dots');
slides.forEach((_,i) => {
	const dot = document.createElement('div');
	dot.classList.add('dot');
	if (i === 0) dot.classList.add('dot_selected');
	dots.appendChild(dot)
})

// Cacher les autres images et montrer qu'une seule a la fois : //
const imgs = document.querySelectorAll('.banner-img');
imgs.forEach((img, i ) => {
	if ( i !== 0) img.style.display = 'none';
})

// Création d'une boucle avec le % et quelle slide afficher ainsi que le texte avec le .tagline //
let currentIndex = 0;

function gotoSlide(index) {
	console.log(index);
	currentIndex = index
	if (index === -1) {
		currentIndex = slides.length - 1
	}
	if (index === slides.length  ) {
		currentIndex = 0
	}
	// currentIndex = (index + slides.length) % slides.length; 

	imgs.forEach(img => img.style.display = 'none');
	imgs[currentIndex].style.display = 'block'
	document.querySelector("#banner p").innerHTML = slides[currentIndex].tagLine;

	// Permets d'ajouter le selected sur le dot de la slide active  //
	document.querySelectorAll('.dot').forEach((dot, i) => {
		dot.classList.toggle('dot_selected', i === currentIndex);
	})
}

// Passage a la slide d'avant ou d'aprés  en fonction de la fléche appuyé au 'Click' //
document.querySelector('.arrow_left').addEventListener('click', () => {
	gotoSlide(currentIndex - 1)
})

document.querySelector('.arrow_right').addEventListener('click', () => {
	gotoSlide(currentIndex + 1)
})