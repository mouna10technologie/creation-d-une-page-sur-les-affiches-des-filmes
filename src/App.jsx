import Header from "./Header"
import Body from "./Body"
import "./App.css"
import Careau from "./Careau"
function App() {
  const box = [[
    {
      image: "https://tse1.mm.bing.net/th/id/OIP.eFvcOqPj3J32ErK-tHgOUgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
      titre: "The Poison Rose (2023)",
      description: " Dans ce film dramatique et policier, Travis (Travolta), ancien joueur de football devenu détective privé, est engagé pour retrouver la fille d’un médecin (Freeman) introuvable.  ",},
    {
      image: "	https://www.framerated.co.uk/frwpcontent/uploads/2020/04/extraction01-978x652.jpg",
      titre: "Extraction (2020)",
      description: "Un mercenaire (Chris Hemsworth) est envoyé au Bangladesh pour sauver l’enfant enlevé d’un baron de la drogue. Effets spectaculaires, combats brutaux et course-poursuites haletantes.",
    },

    {
      image: "https://www.themoviedb.org/t/p/original/lfA4GW15zJd7Xn4pWkFMyMUDOyi.jpg",
      titre: "The Notebook (2004)",
      description: "Une histoire d’amour passionnelle entre Noah et Allie, séparés par les classes sociales. Un drame romantique émouvant, riche en souvenirs et émotions brutes.",
    },
    
 {
      image: "https://m.media-amazon.com/images/M/MV5BMjQ1MTYzZmItMTkzYy00NzdmLTlhYmMtMzk5YjhiOThmZDgwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      titre: "Tesla: The Electric Mind (2025) ",
      description: "Film sur l’inventeur Nikola Tesla, son génie visionnaire, ses innovations et rivalités. ",
    },

  ],
  [
    {
      image: "https://image.tmdb.org/t/p/original/8IB2e4r4oVhHnANbnm7O3Tj6tF8.jpg",
      titre: " Inception (2010)",
      description: "Un voleur (DiCaprio) infiltre les rêves pour y voler des informations. Un labyrinthe visuel, intrigues en couches temporelles et ambiances oniriques sublimes.",
    },
    {
      image: "https://www.themoviedb.org/t/p/original/pt7ZeF0RKJZgFe11YUxaO4J8GCc.jpg",
      titre: " Spotlight (2015)",
      description: "Le New York Times enquête sur les abus du clergé catholique. Une plongée dans le journalisme d’investigation, la vérité et l’éthique.",
    },

    {
      image: "	https://th.bing.com/th/id/R.e8324c225c5cba7f5eaa0f565958d626?rik=3V0EwXNOo6gPfQ&riu=http%3a%2f%2fwww.truemovie.com%2f2014Poster%2ftheory_of_everything_ver2.jpg&ehk=27OpZSR7zxVsucz0nPFdcnB4Mc7dAX9gtrFHNEiLcls%3d&risl=&pid=ImgRaw&r=0https://www.imdb.com/title/tt2980516/",
      titre: " The Theory of Everything (2014)",
      description: "Le parcours du physicien Stephen Hawking, de sa rencontre avec Jane à sa maladie dégénérative. Un film inspirant, porté par Eddie Redmayne et Felicity Jones.",
    },
    
 {
      image: "https://m.media-amazon.com/images/M/MV5BMjQ1MTYzZmItMTkzYy00NzdmLTlhYmMtMzk5YjhiOThmZDgwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      titre: "Tesla: The Electric Mind (2025) ",
      description: "Film sur l’inventeur Nikola Tesla, son génie visionnaire, ses innovations et rivalités. ",
    },

  ],

/*{} se sont les affiches des films-------------------------------------------------------------------*/

[
    {
      image: "https://th.bing.com/th/id/R.ae8f5b93bf48519443211b4b568cc0e2?rik=JEQ1kr%2fDEYY77A&riu=http%3a%2f%2fnews.freshnews96.com%2fwp-content%2fuploads%2f2025%2f02%2f60-5.jpg&ehk=aOvcRBsfAFymjl2lEBUdRRnLQGWLVl0jVTTV%2fPpP7v4%3d&risl=&pid=ImgRaw&r=0",
      titre: "The Gorge (2025)",
      description: "  Un thriller mêlant action, romance et science‑fiction. Deux snipers isolés doivent garder un mystérieux ravin. Leur connexion nait dans la solitude, avec tension et émotion palpable ",},

     {
      image: "https://i.ytimg.com/vi/B02ueFGdPEY/maxresdefault.jpg",
      titre: "Ballerina (2025)",
      description: "  Spin‑off de la franchise John Wick, avec Ana de Armas en ballerine devenue assassin pour venger sa famille. Rythmé, stylisé, avec des chorégraphies mortelles ",},
     {
      image: "https://images.justwatch.com/poster/325895806/s718/the-accountant-2.jpg",
      titre: "The Accountant 2 (2025)",
      description: " Ben Affleck reprend son rôle d’assassin-détective, aux côtés de son frère joué par Jon Bernthal. Mystère et combats réalistes sont au programme.   ",},
 {
      image: "https://m.media-amazon.com/images/M/MV5BMjQ1MTYzZmItMTkzYy00NzdmLTlhYmMtMzk5YjhiOThmZDgwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      titre: "Tesla: The Electric Mind (2025) ",
      description: "Film sur l’inventeur Nikola Tesla, son génie visionnaire, ses innovations et rivalités. ",
    },
  ],
  [
     {
      image: "https://http2.mlstatic.com/D_NQ_NP_815673-MLA48603672560_122021-O.webp",
      titre: "Springsteen: Deliver Me from Nowhere (2025)",
      description: "Biopic musical sur Bruce Springsteen, axé sur la création de l’album Nebraska.    ",},

    {
      image: "https://m.media-amazon.com/images/M/MV5BODM0M2M4YWQtMzhlNy00NjdkLWFkODktOGNlNTc4OTFiZjZmXkEyXkFqcGc@._V1_.jpg",
      titre: "Nonnas (2025)",
      description: "  Histoire vraie d’un homme rendant hommage à sa mère en ouvrant un restaurant local avec des vraies grands-mères comme chefs. Drame teinté d’humour.  ",},


     {
      image: "https://assets.mycast.io/posters/cleopatra-biopic-fan-casting-poster-382095-large.jpg?1694721926",
      titre: "Cleopatra: Queen of the Nile (2025) ",
      description: " Épopée visuelle sur la vie de la reine égyptienne, pleine de drame politique et de belles reconstitutions.  ",},

    {
      image: "https://m.media-amazon.com/images/M/MV5BMjQ1MTYzZmItMTkzYy00NzdmLTlhYmMtMzk5YjhiOThmZDgwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      titre: "Tesla: The Electric Mind (2025) ",
      description: "Film sur l’inventeur Nikola Tesla, son génie visionnaire, ses innovations et rivalités. ",
    },


  ],





]
  return (
    <>
    <Header/>
    <Body/>
      {box.map((carr) => (<Careau carr={carr} />))}


    </>
  )
}
export default App