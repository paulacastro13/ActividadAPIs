const contenedor = document.getElementById('container-personajes');

async function traerPersonajes() {
    try {
        const personajes = [];
        const res1 = await fetch("https://rickandmortyapi.com/api/character");
        const data1 = await res1.json();
        personajes.push(...data1.results);
        const totalPaginas = data1.info.pages;

        const promesas = [];
        for (let p = 1; p <= totalPaginas; p++) {
            promesas.push(fetch(`https://rickandmortyapi.com/api/character?page=${p}`).then(r => r.json()));
        }
        const resultados = await Promise.all(promesas);
        resultados.forEach(r => personajes.push(...r.results));

        contenedor.innerHTML = '';
        personajes.forEach(char => {
            const div = document.createElement('div');
            div.className = 'personaje';
            div.innerHTML = `
                <img src="${char.image}" alt="${char.name}" />
                <h3>${char.name}</h3>
                <p>${char.species} — ${char.status}</p>
            `;
            contenedor.appendChild(div);
        });
    } catch (error) {
        console.error('Error cargando personajes:', error);
        contenedor.innerHTML = '<p>Error al cargar personajes.</p>';
    }
}

traerPersonajes();
