const filmes = [
    { titulo: "Homem-ferro", duracao: 180, genero: "Ação", nota: 8.5 },
    { titulo: "Interestelar", duracao: 169, genero: "Ficção", nota: 9.2 },
    { titulo: "Toy Story", duracao: 81, genero: "Animação", nota: 8.3 },
    { titulo: "O Poderoso Chefão", duracao: 175, genero: "Drama", nota: 9.6 },
    { titulo: "Batman vs Superman", duracao: 152, genero: "Ação", nota: 6.5 },
    { titulo: "Velozes e Furiosos", duracao: 107, genero: "Ação", nota: 4.9 }
  ];
 
const titulos = filmes.map(filme => filme.titulo);
console.log(titulos);
``
 
    const titulosDuracao = filmes.filter(filme => filme.duracao > 120)
    console.log(titulosDuracao);
 
    const duracaoTotal = filmes.reduce((acumulador, filme) => acumulador + filme.duracao, 0);
    console.log(duracaoTotal);
 
    const filmesNotaAlta = filmes.filter(filme => filme.nota > 9)
    console.log(filmesNotaAlta);
 
    const temFilmeabaixo = filmes.some(filme => filme.nota < 5);
    console.log(temFilmeabaixo);
 

    const todosFilmesBoas = filmes.every(filme => filme.nota >= 5);
    console.log(todosFilmesBoas);
 
 
    const filmesOrdenados = filmes.sort((a, b) => b.nota - a.nota);
    console.log(filmesOrdenados);
 
    filmes.splice(1, 1, { titulo: "O Senhor dos Anéis", duracao: 178, genero: "Fantasia", nota: 9.4 });
    console.log(filmes);