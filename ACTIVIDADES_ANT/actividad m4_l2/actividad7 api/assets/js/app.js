let peliculasCache = null;

async function obtenerPeliculas() {
	if (peliculasCache) return peliculasCache;
	const respuesta = await fetch("https://ghibliapi.vercel.app/films");
	peliculasCache = await respuesta.json();
	return peliculasCache;
}

async function listarTitulosDirector() {
	console.clear();
	const peliculas = await obtenerPeliculas();
	peliculas.forEach(pelicula => {
		console.log(pelicula.title, "-", pelicula.director);
	});
}

async function listarTituloAnio() {
	console.clear();
	const peliculas = await obtenerPeliculas();
	peliculas.forEach(pelicula => {
		console.log(pelicula.title, "-", pelicula.release_date);
	});
}

async function listarTituloDescripcion() {
	console.clear();
	const peliculas = await obtenerPeliculas();
	peliculas.forEach(pelicula => {
		console.log(pelicula.title, "-", pelicula.description);
	});
}

async function listarIds() {
	console.clear();
	const peliculas = await obtenerPeliculas();
	peliculas.forEach(pelicula => {
		console.log(pelicula.id);
	});
}
