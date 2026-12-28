import { Movie, Series } from './types';

export const CURATED_MOVIES: Movie[] = [
  {
    id: 27205,
    title: 'Inception',
    slug: 'inception',
    overview:
      'Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets, is offered a chance to regain his old life as payment for a task considered to be impossible: "inception", the implantation of another person\'s idea into a target\'s subconscious.',
    posterPath: 'https://image.tmdb.org/t/p/w500/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg',
    releaseDate: '2010-07-16',
    year: 2010,
    rating: 8.8,
    voteCount: 36240,
    genres: ['Action', 'Sci-Fi', 'Adventure'],
    runtime: 148,
    certification: 'PG-13',
    director: 'Christopher Nolan',
    tagLine: 'Your mind is the scene of the crime.',
    language: 'English',
    trailerYoutubeKey: 'YoHD9XEInc0',
    similarSlugs: ['interstellar', 'the-matrix', 'the-dark-knight'],
    cast: [
      { id: 6193, name: "Leonardo DiCaprio", character: "Dom Cobb", profilePath: "https://image.tmdb.org/t/p/w185/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg" },
      { id: 24045, name: "Joseph Gordon-Levitt", character: "Arthur", profilePath: "https://image.tmdb.org/t/p/w185/z2FA8js799xqtfiFjBTicFYdfk.jpg" },
      { id: 3899, name: "Ken Watanabe", character: "Saito", profilePath: "https://image.tmdb.org/t/p/w185/psAXOYp9SBOXvg6AXzARDedNQ9P.jpg" },
      { id: 2524, name: "Tom Hardy", character: "Eames", profilePath: "https://image.tmdb.org/t/p/w185/d81K0RH8UX7tZj49tZaQhZ9ewH.jpg" },
      { id: 27578, name: "Elliot Page", character: "Ariadne", profilePath: "https://image.tmdb.org/t/p/w185/nXO8DE4biVXY4UDYP0NdIY1zvXS.jpg" },
    ],
  },
  {
    id: 155,
    title: 'The Dark Knight',
    slug: 'the-dark-knight',
    overview:
      'Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.',
    posterPath: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/oOjJuRwFsQ1eymZf3g2Z72hV3P.jpg',
    releaseDate: '2008-07-18',
    year: 2008,
    rating: 9.0,
    voteCount: 32400,
    genres: ['Action', 'Crime', 'Drama'],
    runtime: 152,
    certification: 'PG-13',
    director: 'Christopher Nolan',
    tagLine: 'Why so serious?',
    language: 'English',
    trailerYoutubeKey: 'EXeTwQWrcwY',
    similarSlugs: ['inception', 'interstellar', 'gladiator-ii'],
    cast: [
      { id: 3894, name: "Christian Bale", character: "Bruce Wayne", profilePath: "https://image.tmdb.org/t/p/w185/7Pxez9J8fuPd2Mn9kex13YALrCQ.jpg" },
      { id: 1810, name: "Heath Ledger", character: "Joker", profilePath: "https://image.tmdb.org/t/p/w185/p2z2bURSg7nuMsN9P2s61e2RvNz.jpg" },
      { id: 6383, name: "Aaron Eckhart", character: "Harvey Dent", profilePath: "https://image.tmdb.org/t/p/w185/u5JjnRMr9zKEVvOP7k3F6gdcwT6.jpg" },
      { id: 3895, name: "Michael Caine", character: "Alfred", profilePath: "https://image.tmdb.org/t/p/w185/bVZRMlpjTAO2pJK6v90buFgVbSW.jpg" },
      { id: 1579, name: "Maggie Gyllenhaal", character: "Rachel", profilePath: "https://image.tmdb.org/t/p/w185/vsfkWdYWmA9CpzMHTJzrFxlDnEZ.jpg" },
    ],
  },
  {
    id: 157336,
    title: 'Interstellar',
    slug: 'interstellar',
    overview:
      'The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage across deep uncharted cosmos.',
    posterPath: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
    releaseDate: '2014-11-07',
    year: 2014,
    rating: 8.7,
    voteCount: 34100,
    genres: ['Adventure', 'Drama', 'Sci-Fi'],
    runtime: 169,
    certification: 'PG-13',
    director: 'Christopher Nolan',
    tagLine: 'Mankind was born on Earth. It was never meant to die here.',
    language: 'English',
    trailerYoutubeKey: 'zSWdZVtXT7E',
    similarSlugs: ['inception', 'dune-part-two', 'the-matrix'],
    cast: [
      { id: 10297, name: "Matthew McConaughey", character: "Cooper", profilePath: "https://image.tmdb.org/t/p/w185/lCySuYjhXix3FzQdS4oceDDrXKI.jpg" },
      { id: 1813, name: "Anne Hathaway", character: "Brand", profilePath: "https://image.tmdb.org/t/p/w185/h1hgb3GaRi7ClMJWP2QYzyn2euE.jpg" },
      { id: 3895, name: "Michael Caine", character: "Professor Brand", profilePath: "https://image.tmdb.org/t/p/w185/bVZRMlpjTAO2pJK6v90buFgVbSW.jpg" },
      { id: 83002, name: "Jessica Chastain", character: "Murph", profilePath: "https://image.tmdb.org/t/p/w185/mR1ELpP0T2Q1ZRSaADPgtrbPGla.jpg" },
      { id: 1893, name: "Casey Affleck", character: "Tom", profilePath: "https://image.tmdb.org/t/p/w185/304ilSygaCRWykoBWAL67TOw8g9.jpg" },
    ],
  },
  {
    id: 693134,
    title: 'Dune: Part Two',
    slug: 'dune-part-two',
    overview:
      'Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.',
    posterPath: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s520fff.jpg',
    releaseDate: '2024-03-01',
    year: 2024,
    rating: 8.6,
    voteCount: 16200,
    genres: ['Sci-Fi', 'Adventure', 'Action'],
    runtime: 166,
    certification: 'PG-13',
    director: 'Denis Villeneuve',
    tagLine: 'Long live the fighters.',
    language: 'English',
    trailerYoutubeKey: 'Way9Dexny3w',
    similarSlugs: ['interstellar', 'gladiator-ii', 'inception'],
    cast: [
      { id: 1190668, name: "Timothée Chalamet", character: "Paul Atreides", profilePath: "https://image.tmdb.org/t/p/w185/dFxpwRpmzpVfP1zjluH68DeQhyj.jpg" },
      { id: 505710, name: "Zendaya", character: "Chani", profilePath: "https://image.tmdb.org/t/p/w185/qGkBlyn1AwQpuFnRARMRwj0iHZp.jpg" },
      { id: 933238, name: "Rebecca Ferguson", character: "Jessica", profilePath: "https://image.tmdb.org/t/p/w185/ra53cM1aNmdH0aFhj8yBqPOj2fb.jpg" },
      { id: 3810, name: "Javier Bardem", character: "Stilgar", profilePath: "https://image.tmdb.org/t/p/w185/zfRID0jx8DKBluPGU9xtk9sZWUt.jpg" },
      { id: 16851, name: "Josh Brolin", character: "Gurney Halleck", profilePath: "https://image.tmdb.org/t/p/w185/sX2etBbIkxRaCsATyw5ZpOVMPTD.jpg" },
    ],
  },
  {
    id: 872585,
    title: 'Oppenheimer',
    slug: 'oppenheimer',
    overview:
      'The story of J. Robert Oppenheimer\'s role in the development of the atomic bomb during World War II, examining the personal crisis and political consequences of creating humanity\'s ultimate destructive force.',
    posterPath: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    releaseDate: '2023-07-21',
    year: 2023,
    rating: 8.9,
    voteCount: 22800,
    genres: ['Drama', 'History', 'Biography'],
    runtime: 180,
    certification: 'R',
    director: 'Christopher Nolan',
    tagLine: 'The world forever changes.',
    language: 'English',
    trailerYoutubeKey: 'uYPbbksJxIg',
    similarSlugs: ['the-dark-knight', 'interstellar'],
    cast: [
      { id: 2037, name: "Cillian Murphy", character: "J. Robert Oppenheimer", profilePath: "https://image.tmdb.org/t/p/w185/2lKs67r7FI4bPu0AXxMUJZxmUXn.jpg" },
      { id: 5081, name: "Emily Blunt", character: "Kitty Oppenheimer", profilePath: "https://image.tmdb.org/t/p/w185/5nCSG5TL1bP1geD8aaBfaLnLLCD.jpg" },
      { id: 1892, name: "Matt Damon", character: "Leslie Groves", profilePath: "https://image.tmdb.org/t/p/w185/aCvBXTAR9B1qRjIRzMBYhhbm1fR.jpg" },
      { id: 3223, name: "Robert Downey Jr.", character: "Lewis Strauss", profilePath: "https://image.tmdb.org/t/p/w185/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg" },
      { id: 1373737, name: "Florence Pugh", character: "Jean Tatlock", profilePath: "https://image.tmdb.org/t/p/w185/1QfiLnofJFlOJOLCWaxyDpIN03v.jpg" },
    ],
  },
  {
    id: 603,
    title: 'The Matrix',
    slug: 'the-matrix',
    overview:
      'Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth with simulated reality.',
    posterPath: 'https://image.tmdb.org/t/p/w500/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/tlm8UkiQsitc8rSuIAscQDCnP8d.jpg',
    releaseDate: '1999-03-31',
    year: 1999,
    rating: 8.7,
    voteCount: 25400,
    genres: ['Action', 'Sci-Fi'],
    runtime: 136,
    certification: 'R',
    director: 'Lilly & Lana Wachowski',
    tagLine: 'Welcome to the Real World.',
    language: 'English',
    trailerYoutubeKey: 'vKQi3bBA1y8',
    similarSlugs: ['inception', 'interstellar'],
    cast: [
      { id: 6384, name: "Keanu Reeves", character: "Neo", profilePath: "https://image.tmdb.org/t/p/w185/8RZLOyYGsoRe9p44q3xin9QkMHv.jpg" },
      { id: 2975, name: "Laurence Fishburne", character: "Morpheus", profilePath: "https://image.tmdb.org/t/p/w185/2GbXERENPpl5MmlqOLlPVaVtifD.jpg" },
      { id: 530, name: "Carrie-Anne Moss", character: "Trinity", profilePath: "https://image.tmdb.org/t/p/w185/9zya72vRZYBQILfetACsnmCBgdj.jpg" },
      { id: 1331, name: "Hugo Weaving", character: "Agent Smith", profilePath: "https://image.tmdb.org/t/p/w185/lSC8Et0PYi5zeQb3IpPkFje7hgR.jpg" },
      { id: 9364, name: "Gloria Foster", character: "Oracle", profilePath: "https://image.tmdb.org/t/p/w185/AriGXtC9fjBOia9Zr8CZjn4o3rx.jpg" },
    ],
  },
  {
    id: 558449,
    title: 'Gladiator II',
    slug: 'gladiator-ii',
    overview:
      'Years after witnessing the death of the revered hero Maximus at the hands of his uncle, Lucius must enter the Colosseum after his home is conquered by the tyrannical Emperors who now lead Rome with an iron fist.',
    posterPath: 'https://image.tmdb.org/t/p/w500/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/tOqIwliWMovSIZ9DyvHcHI7p2im.jpg',
    releaseDate: '2024-11-22',
    year: 2024,
    rating: 7.8,
    voteCount: 8200,
    genres: ['Action', 'Adventure', 'Drama'],
    runtime: 148,
    certification: 'R',
    director: 'Ridley Scott',
    tagLine: 'Strength and honor reborn.',
    language: 'English',
    trailerYoutubeKey: '4rgYUipGJNo',
    similarSlugs: ['the-dark-knight', 'dune-part-two'],
    cast: [
      { id: 2326151, name: "Paul Mescal", character: "Lucius", profilePath: "https://image.tmdb.org/t/p/w185/vrzZ41TGNAFgfmZjC2sOJySzBLd.jpg" },
      { id: 5292, name: "Denzel Washington", character: "Macrinus", profilePath: "https://image.tmdb.org/t/p/w185/jj2Gcobpopokal0YstuCQW0ldJ4.jpg" },
      { id: 1253360, name: "Pedro Pascal", character: "General Acacius", profilePath: "https://image.tmdb.org/t/p/w185/oKcMbVn0NJTNzQt0ClKKvVXkm60.jpg" },
      { id: 935, name: "Connie Nielsen", character: "Lucilla", profilePath: "https://image.tmdb.org/t/p/w185/gSQ3O3PJ6ly6nT63joOtfZyscFP.jpg" },
      { id: 1597365, name: "Joseph Quinn", character: "Emperor Geta", profilePath: "https://image.tmdb.org/t/p/w185/zshhuioZaH8S5ZKdMcojzWi1ntl.jpg" },
    ],
  },
  {
    id: 129,
    title: 'Spirited Away',
    slug: 'spirited-away',
    overview:
      'A young girl, Chihiro, becomes trapped in a strange world of spirits. After her parents are transformed into giant pigs, she must take a job at a luxurious bathhouse catering to supernatural guests to free them and return to the human realm.',
    posterPath: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/6oaL4DP75yABrd5EbC4H2zq5ghc.jpg',
    releaseDate: '2001-07-20',
    year: 2001,
    rating: 8.6,
    voteCount: 16800,
    genres: ['Animation', 'Family', 'Fantasy'],
    runtime: 125,
    certification: 'PG',
    director: 'Hayao Miyazaki',
    tagLine: 'The tunnel led to a mysterious world.',
    language: 'Japanese',
    trailerYoutubeKey: 'ByXuk9QqQkk',
    similarSlugs: ['inception'],
    cast: [
      { id: 19587, name: "Rumi Hiiragi", character: "Chihiro (voice)", profilePath: "https://image.tmdb.org/t/p/w185/nTKM4GgfkrZvAOFL55uhEuckt7M.jpg" },
      { id: 19588, name: "Miyu Irino", character: "Haku (voice)", profilePath: "https://image.tmdb.org/t/p/w185/8qEEhHUObNvGQr4e6eqLu5z4qTz.jpg" },
      { id: 19589, name: "Mari Natsuki", character: "Yubaba / Zeniba (voice)", profilePath: "https://image.tmdb.org/t/p/w185/MIFzUc77Sx57FQOZsoiGWEbpH2.jpg" },
      { id: 19590, name: "Takashi Naito", character: "Father (voice)", profilePath: "https://image.tmdb.org/t/p/w185/xwsm0ygjG79jLIogutwo6r64igy.jpg" },
      { id: 19591, name: "Yasuko Sawaguchi", character: "Mother (voice)", profilePath: "https://image.tmdb.org/t/p/w185/rWspusb13VeJowmctnniXYYTcqq.jpg" },
    ],
  },
  {
    "id": 238,
    "title": "The Godfather",
    "slug": "the-godfather",
    "overview": "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.",
    "posterPath": "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/ejdD20cdHNFAYAN2DlqPToXKyzx.jpg",
    "releaseDate": "1972-03-14",
    "year": 1972,
    "rating": 8.7,
    "voteCount": 23851,
    "genres": [
      "Drama",
      "Crime"
    ],
    "runtime": 175,
    "certification": "PG-13",
    "director": "Francis Ford Coppola",
    "tagLine": "An offer you can't refuse.",
    "language": "English",
    "trailerYoutubeKey": "Ew9ngL1GZvs",
    "cast": [
      {
        "id": 3084,
        "name": "Marlon Brando",
        "character": "Don Vito Corleone",
        "profilePath": "https://image.tmdb.org/t/p/w185/yIvLpf9U9NfAvC7fuAgOQ8tu51T.jpg"
      },
      {
        "id": 1158,
        "name": "Al Pacino",
        "character": "Michael Corleone",
        "profilePath": "https://image.tmdb.org/t/p/w185/m8HAAjq1T75JypKk0v1FFQn4ysZ.jpg"
      },
      {
        "id": 3085,
        "name": "James Caan",
        "character": "Sonny Corleone",
        "profilePath": "https://image.tmdb.org/t/p/w185/z2Lz3rtxZ7aJjzBUkCnExvo8stn.jpg"
      },
      {
        "id": 3087,
        "name": "Robert Duvall",
        "character": "Tom Hagen",
        "profilePath": "https://image.tmdb.org/t/p/w185/3tcKxC5Sc3DJ6XPDKKC2EAomEWn.jpg"
      },
      {
        "id": 3086,
        "name": "Richard S. Castellano",
        "character": "Clemenza",
        "profilePath": "https://image.tmdb.org/t/p/w185/1vr75BdHWret81vuSJ3ugiCBkxw.jpg"
      }
    ]
  },
  {
    "id": 278,
    "title": "The Shawshank Redemption",
    "slug": "the-shawshank-redemption",
    "overview": "Imprisoned in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden. During his long stretch in prison, Dufresne comes to be admired by the other inmates -- including an older prisoner named Red -- for his integrity and unquenchable sense of hope.",
    "posterPath": "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/pNjh59JSxChQktamG3LMp9ZoQzp.jpg",
    "releaseDate": "1994-09-23",
    "year": 1994,
    "rating": 8.7,
    "voteCount": 31680,
    "genres": [
      "Drama",
      "Crime"
    ],
    "runtime": 142,
    "certification": "PG-13",
    "director": "Frank Darabont",
    "tagLine": "Fear can hold you prisoner. Hope can set you free.",
    "language": "English",
    "trailerYoutubeKey": "PLl99DlL6b4",
    "cast": [
      {
        "id": 504,
        "name": "Tim Robbins",
        "character": "Andy Dufresne",
        "profilePath": "https://image.tmdb.org/t/p/w185/3FfJMIVwXgsIXbAT8ECBSZJAncR.jpg"
      },
      {
        "id": 192,
        "name": "Morgan Freeman",
        "character": "Ellis Boyd 'Red' Redding",
        "profilePath": "https://image.tmdb.org/t/p/w185/905k0RFzH0Kd6gx8oSxRdnr6FL.jpg"
      },
      {
        "id": 4029,
        "name": "Bob Gunton",
        "character": "Warden Norton",
        "profilePath": "https://image.tmdb.org/t/p/w185/ulbVvuBToBN3aCGcV028hwO0MOP.jpg"
      },
      {
        "id": 6573,
        "name": "William Sadler",
        "character": "Heywood",
        "profilePath": "https://image.tmdb.org/t/p/w185/rWeb2kjYCA7V9MC9kRwRpm57YoY.jpg"
      },
      {
        "id": 6574,
        "name": "Clancy Brown",
        "character": "Captain Byron T. Hadley",
        "profilePath": "https://image.tmdb.org/t/p/w185/1JeBRNG7VS7r64V9lOvej9bZXW5.jpg"
      }
    ]
  },
  {
    "id": 680,
    "title": "Pulp Fiction",
    "slug": "pulp-fiction",
    "overview": "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this sprawling, comedic crime caper. Their adventures unfurl in three stories that ingeniously trip back and forth in time.",
    "posterPath": "https://image.tmdb.org/t/p/w500/vQWk5YBFWF4bZaofAbv0tShwBvQ.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg",
    "releaseDate": "1994-09-10",
    "year": 1994,
    "rating": 8.5,
    "voteCount": 31181,
    "genres": [
      "Thriller",
      "Crime",
      "Comedy"
    ],
    "runtime": 154,
    "certification": "PG-13",
    "director": "Quentin Tarantino",
    "tagLine": "You won’t know the facts until you’ve seen the fiction.",
    "language": "English",
    "trailerYoutubeKey": "tGpTpVyI_OQ",
    "cast": [
      {
        "id": 8891,
        "name": "John Travolta",
        "character": "Vincent Vega",
        "profilePath": "https://image.tmdb.org/t/p/w185/ap8eEYfBKTLixmVVpRlq4NslDD5.jpg"
      },
      {
        "id": 2231,
        "name": "Samuel L. Jackson",
        "character": "Jules Winnfield",
        "profilePath": "https://image.tmdb.org/t/p/w185/AiAYAqwpM5xmiFrAIeQvUXDCVvo.jpg"
      },
      {
        "id": 139,
        "name": "Uma Thurman",
        "character": "Mia Wallace",
        "profilePath": "https://image.tmdb.org/t/p/w185/sBgAZWi3o4FsnaTvnTNtK6jpQcF.jpg"
      },
      {
        "id": 62,
        "name": "Bruce Willis",
        "character": "Butch Coolidge",
        "profilePath": "https://image.tmdb.org/t/p/w185/w3aXr1e7gQCn8MSp1vW4sXHn99P.jpg"
      },
      {
        "id": 10182,
        "name": "Ving Rhames",
        "character": "Marsellus Wallace",
        "profilePath": "https://image.tmdb.org/t/p/w185/tOVDvu1EQP78AwaUw6uh1wN818E.jpg"
      }
    ]
  },
  {
    "id": 550,
    "title": "Fight Club",
    "slug": "fight-club",
    "overview": "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground \"fight clubs\" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.",
    "posterPath": "https://image.tmdb.org/t/p/w500/jSziioSwPVrOy9Yow3XhWIBDjq1.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/c6OLXfKAk5BKeR6broC8pYiCquX.jpg",
    "releaseDate": "1999-10-15",
    "year": 1999,
    "rating": 8.4,
    "voteCount": 33131,
    "genres": [
      "Drama",
      "Thriller"
    ],
    "runtime": 139,
    "certification": "PG-13",
    "director": "David Fincher",
    "tagLine": "Mischief. Mayhem. Soap.",
    "language": "English",
    "trailerYoutubeKey": "dfeUzm6KF4g",
    "cast": [
      {
        "id": 819,
        "name": "Edward Norton",
        "character": "Narrator",
        "profilePath": "https://image.tmdb.org/t/p/w185/8nytsqL59SFJTVYVrN72k6qkGgJ.jpg"
      },
      {
        "id": 287,
        "name": "Brad Pitt",
        "character": "Tyler Durden",
        "profilePath": "https://image.tmdb.org/t/p/w185/ajNaPmXVVMJFg9GWmu6MJzTaXdV.jpg"
      },
      {
        "id": 1283,
        "name": "Helena Bonham Carter",
        "character": "Marla Singer",
        "profilePath": "https://image.tmdb.org/t/p/w185/hJMbNSPJ2PCahsP3rNEU39C8GWU.jpg"
      },
      {
        "id": 7470,
        "name": "Meat Loaf",
        "character": "Robert Paulson",
        "profilePath": "https://image.tmdb.org/t/p/w185/1zkohpaG3my4qQAZGVgzgPuXwZ6.jpg"
      },
      {
        "id": 7499,
        "name": "Jared Leto",
        "character": "Angel Face",
        "profilePath": "https://image.tmdb.org/t/p/w185/ca3x0OfIKbJppZh8S1Alx3GfUZO.jpg"
      }
    ]
  },
  {
    "id": 13,
    "title": "Forrest Gump",
    "slug": "forrest-gump",
    "overview": "A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.",
    "posterPath": "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/66Kn4XWhkuPkJxOJyPEx4U2CUfN.jpg",
    "releaseDate": "1994-06-23",
    "year": 1994,
    "rating": 8.5,
    "voteCount": 30746,
    "genres": [
      "Comedy",
      "Drama",
      "Romance"
    ],
    "runtime": 142,
    "certification": "PG-13",
    "director": "Robert Zemeckis",
    "tagLine": "The world will never be the same once you've seen it through the eyes of Forrest Gump.",
    "language": "English",
    "trailerYoutubeKey": "0jKUpBmYO1Q",
    "cast": [
      {
        "id": 31,
        "name": "Tom Hanks",
        "character": "Forrest Gump",
        "profilePath": "https://image.tmdb.org/t/p/w185/oFvZoKI6lvU03n4YoNGAll9rkas.jpg"
      },
      {
        "id": 32,
        "name": "Robin Wright",
        "character": "Jenny Curran",
        "profilePath": "https://image.tmdb.org/t/p/w185/d3rIv0y2p0jMsQ7ViR7O1606NZa.jpg"
      },
      {
        "id": 33,
        "name": "Gary Sinise",
        "character": "Lieutenant Dan Taylor",
        "profilePath": "https://image.tmdb.org/t/p/w185/olRjiV8ZhBixQiTvrGwXhpVXxsV.jpg"
      },
      {
        "id": 35,
        "name": "Sally Field",
        "character": "Mrs. Gump",
        "profilePath": "https://image.tmdb.org/t/p/w185/iMeq1j9Xwvaf6PbTJ0FQz69fpuA.jpg"
      },
      {
        "id": 34,
        "name": "Mykelti Williamson",
        "character": "Bubba Blue",
        "profilePath": "https://image.tmdb.org/t/p/w185/dR16zD9AjnHWbeN5OVmJWE0vSax.jpg"
      }
    ]
  },
  {
    "id": 496243,
    "title": "Parasite",
    "slug": "parasite",
    "overview": "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
    "posterPath": "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
    "releaseDate": "2019-05-30",
    "year": 2019,
    "rating": 8.5,
    "voteCount": 21578,
    "genres": [
      "Comedy",
      "Thriller",
      "Drama"
    ],
    "runtime": 133,
    "certification": "PG-13",
    "director": "Bong Joon Ho",
    "tagLine": "Act like you own the place.",
    "language": "ko",
    "trailerYoutubeKey": "lkA5ifth91k",
    "cast": [
      {
        "id": 20738,
        "name": "Song Kang-ho",
        "character": "Kim Ki-taek",
        "profilePath": "https://image.tmdb.org/t/p/w185/kBM9UTPYXUA2RNk210DXhztLFns.jpg"
      },
      {
        "id": 115290,
        "name": "Lee Sun-kyun",
        "character": "Park Dong-ik",
        "profilePath": "https://image.tmdb.org/t/p/w185/nHFBbSFohzOUOvMxPVwe3Es2nJw.jpg"
      },
      {
        "id": 556435,
        "name": "Cho Yeo-jeong",
        "character": "Yeon-kyo",
        "profilePath": "https://image.tmdb.org/t/p/w185/5MgWM8pkUiYkj9MEaEpO0Ir1FD9.jpg"
      },
      {
        "id": 1255881,
        "name": "Choi Woo-shik",
        "character": "Ki-woo",
        "profilePath": "https://image.tmdb.org/t/p/w185/9mZ9DNopxpCLUjXd0rLd42TLamw.jpg"
      },
      {
        "id": 1442583,
        "name": "Park So-dam",
        "character": "Ki-jung",
        "profilePath": "https://image.tmdb.org/t/p/w185/fGVOikpvivopeATDy6ZzLdKYXDu.jpg"
      }
    ]
  },
  {
    "id": 533535,
    "title": "Deadpool & Wolverine",
    "slug": "deadpool-wolverine",
    "overview": "A listless Wade Wilson toils away in civilian life with his days as the morally flexible mercenary, Deadpool, behind him. But when his homeworld faces an existential threat, Wade must reluctantly suit-up again with an even more reluctant Wolverine.",
    "posterPath": "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/by8z9Fe8y7p4jo2YlW2SZDnptyT.jpg",
    "releaseDate": "2024-07-24",
    "year": 2024,
    "rating": 7.6,
    "voteCount": 9719,
    "genres": [
      "Action",
      "Comedy",
      "Science Fiction"
    ],
    "runtime": 128,
    "certification": "PG-13",
    "director": "Shawn Levy",
    "tagLine": "Come together.",
    "language": "English",
    "trailerYoutubeKey": "dyq7hMlF9iY",
    "cast": [
      {
        "id": 10859,
        "name": "Ryan Reynolds",
        "character": "Wade Wilson / Deadpool / Nicepool",
        "profilePath": "https://image.tmdb.org/t/p/w185/trzgptffGvAlAT6MEu01fz47cLW.jpg"
      },
      {
        "id": 6968,
        "name": "Hugh Jackman",
        "character": "Logan / Wolverine",
        "profilePath": "https://image.tmdb.org/t/p/w185/4Xujtewxqt6aU0Y81tsS9gkjizk.jpg"
      },
      {
        "id": 2324569,
        "name": "Emma Corrin",
        "character": "Cassandra Nova",
        "profilePath": "https://image.tmdb.org/t/p/w185/miSbXJBlq6S3dVvOr7OoNL4axW6.jpg"
      },
      {
        "id": 15576,
        "name": "Matthew Macfadyen",
        "character": "Mr. Paradox",
        "profilePath": "https://image.tmdb.org/t/p/w185/sFaIfkykJdftwrc3BdEfpdg2mYW.jpg"
      },
      {
        "id": 1464650,
        "name": "Dafne Keen",
        "character": "Laura / X-23",
        "profilePath": "https://image.tmdb.org/t/p/w185/34BhddK5z2YHjfppOleezVrQ7Jt.jpg"
      }
    ]
  },
  {
    "id": 361743,
    "title": "Top Gun: Maverick",
    "slug": "top-gun-maverick",
    "overview": "After more than thirty years of service as one of the Navy’s top aviators, and dodging the advancement in rank that would ground him, Pete “Maverick” Mitchell finds himself training a detachment of TOP GUN graduates for a specialized mission the likes of which no living pilot has ever seen.",
    "posterPath": "https://image.tmdb.org/t/p/w500/n0YuM4f5lvGAP6MAW2kBIzugXnc.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg",
    "releaseDate": "2022-05-21",
    "year": 2022,
    "rating": 8.2,
    "voteCount": 11791,
    "genres": [
      "Action",
      "Drama"
    ],
    "runtime": 131,
    "certification": "PG-13",
    "director": "Joseph Kosinski",
    "tagLine": "Feel the need... The need for speed.",
    "language": "English",
    "trailerYoutubeKey": "Klc__shdj88",
    "cast": [
      {
        "id": 500,
        "name": "Tom Cruise",
        "character": "Capt. Pete 'Maverick' Mitchell",
        "profilePath": "https://image.tmdb.org/t/p/w185/maf8PhSvDCdEwjEMbYfGpojR5RP.jpg"
      },
      {
        "id": 996701,
        "name": "Miles Teller",
        "character": "Lt. Bradley 'Rooster' Bradshaw",
        "profilePath": "https://image.tmdb.org/t/p/w185/kDf3sW3USjEBDQ3Ua7lbwOfwty6.jpg"
      },
      {
        "id": 6161,
        "name": "Jennifer Connelly",
        "character": "Penny Benjamin",
        "profilePath": "https://image.tmdb.org/t/p/w185/wdmcJagSRJ65AuJ4IUCzuHAdvgy.jpg"
      },
      {
        "id": 1241330,
        "name": "Bashir Salahuddin",
        "character": "Wo-1. Bernie 'Hondo' Coleman",
        "profilePath": "https://image.tmdb.org/t/p/w185/ZL5MRzjd6kWkvQXqh5mgPY1CKP.jpg"
      },
      {
        "id": 65717,
        "name": "Jon Hamm",
        "character": "Adm. Beau 'Cyclone' Simpson",
        "profilePath": "https://image.tmdb.org/t/p/w185/mrXE5fZbEDPc7BEE5G21J6qrwzi.jpg"
      }
    ]
  },
  {
    "id": 414906,
    "title": "The Batman",
    "slug": "the-batman",
    "overview": "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.",
    "posterPath": "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/rvtdN5XkWAfGX6xDuPL6yYS2seK.jpg",
    "releaseDate": "2022-03-01",
    "year": 2022,
    "rating": 7.7,
    "voteCount": 12770,
    "genres": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "runtime": 177,
    "certification": "PG-13",
    "director": "Matt Reeves",
    "tagLine": "Unmask the truth.",
    "language": "English",
    "trailerYoutubeKey": "XS8rfqYJXRY",
    "cast": [
      {
        "id": 11288,
        "name": "Robert Pattinson",
        "character": "Bruce Wayne / The Batman",
        "profilePath": "https://image.tmdb.org/t/p/w185/3qZ09UE7lN6AtorfXFRYpEtSY93.jpg"
      },
      {
        "id": 37153,
        "name": "Zoë Kravitz",
        "character": "Selina Kyle",
        "profilePath": "https://image.tmdb.org/t/p/w185/n0mhAgmY6eJQmA7kaugsTZEJgHo.jpg"
      },
      {
        "id": 2954,
        "name": "Jeffrey Wright",
        "character": "Lt. James Gordon",
        "profilePath": "https://image.tmdb.org/t/p/w185/yGcuHGW4glqRpOPxgiCvjcren7F.jpg"
      },
      {
        "id": 72466,
        "name": "Colin Farrell",
        "character": "Oz / The Penguin",
        "profilePath": "https://image.tmdb.org/t/p/w185/5FdalJbrbZ5UCsED5rFrXpvbqJa.jpg"
      },
      {
        "id": 17142,
        "name": "Paul Dano",
        "character": "The Riddler",
        "profilePath": "https://image.tmdb.org/t/p/w185/gOD5bO0hKnzzJm7sJeGeEJjfBBw.jpg"
      }
    ]
  },
  {
    "id": 603692,
    "title": "John Wick: Chapter 4",
    "slug": "john-wick-chapter-4",
    "overview": "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
    "posterPath": "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/7I6VUdPj6tQECNHdviJkUHD2u89.jpg",
    "releaseDate": "2023-03-21",
    "year": 2023,
    "rating": 7.7,
    "voteCount": 8465,
    "genres": [
      "Action",
      "Thriller",
      "Crime"
    ],
    "runtime": 170,
    "certification": "PG-13",
    "director": "Chad Stahelski",
    "tagLine": "No way back, one way out.",
    "language": "English",
    "trailerYoutubeKey": "yjRHZEUamCc",
    "cast": [
      {
        "id": 6384,
        "name": "Keanu Reeves",
        "character": "John Wick",
        "profilePath": "https://image.tmdb.org/t/p/w185/8RZLOyYGsoRe9p44q3xin9QkMHv.jpg"
      },
      {
        "id": 1341,
        "name": "Donnie Yen",
        "character": "Caine",
        "profilePath": "https://image.tmdb.org/t/p/w185/hTlhrrZMj8hZVvD17j4KyAFWBHc.jpg"
      },
      {
        "id": 137905,
        "name": "Bill Skarsgård",
        "character": "Marquis",
        "profilePath": "https://image.tmdb.org/t/p/w185/xBXLx1m0uzhXIbY3wN8lmPGeUHl.jpg"
      },
      {
        "id": 6972,
        "name": "Ian McShane",
        "character": "Winston",
        "profilePath": "https://image.tmdb.org/t/p/w185/rteBJYNgD1yGsHg2HGZAIrYHz1t.jpg"
      },
      {
        "id": 2975,
        "name": "Laurence Fishburne",
        "character": "Bowery King",
        "profilePath": "https://image.tmdb.org/t/p/w185/2GbXERENPpl5MmlqOLlPVaVtifD.jpg"
      }
    ]
  },
  {
    "id": 569094,
    "title": "Spider-Man: Across the Spider-Verse",
    "slug": "spider-man-across-the-spider-verse",
    "overview": "After reuniting with Gwen Stacy, Brooklyn’s full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse, where he encounters the Spider Society, a team of Spider-People charged with protecting the Multiverse's very existence. But when the heroes clash on how to handle a new threat, Miles finds himself pitted against the other Spiders and must set out on his own to save those he loves most.",
    "posterPath": "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/kVd3a9YeLGkoeR50jGEXM6EqseS.jpg",
    "releaseDate": "2023-05-31",
    "year": 2023,
    "rating": 8.3,
    "voteCount": 9465,
    "genres": [
      "Animation",
      "Action",
      "Adventure",
      "Science Fiction"
    ],
    "runtime": 140,
    "certification": "PG-13",
    "director": "Kemp Powers",
    "tagLine": "It's how you wear the mask that matters.",
    "language": "English",
    "trailerYoutubeKey": "LYtS6yKsOEQ",
    "cast": [
      {
        "id": 587506,
        "name": "Shameik Moore",
        "character": "Miles Morales (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/ovUKfVOwJ7CadEHaG3NDsfA5xRq.jpg"
      },
      {
        "id": 130640,
        "name": "Hailee Steinfeld",
        "character": "Gwen Stacy (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/qDInsG0cxWNxS1X4t59TBZ5S6x5.jpg"
      },
      {
        "id": 25072,
        "name": "Oscar Isaac",
        "character": "Miguel O'Hara (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/dW5U5yrIIPmMjRThR9KT2xH6nTz.jpg"
      },
      {
        "id": 226366,
        "name": "Brian Tyree Henry",
        "character": "Jeff Morales (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/2MsJh0bpyzwvOUnXOltHp3j85Pb.jpg"
      },
      {
        "id": 141610,
        "name": "Luna Lauren Vélez",
        "character": "Rio Morales (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/98BvmTJCZHx0jPv0oNcv04Jkmfb.jpg"
      }
    ]
  },
  {
    "id": 634649,
    "title": "Spider-Man: No Way Home",
    "slug": "spider-man-no-way-home",
    "overview": "Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of being a super-hero. When he asks for help from Doctor Strange the stakes become even more dangerous, forcing him to discover what it truly means to be Spider-Man.",
    "posterPath": "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg",
    "releaseDate": "2021-12-15",
    "year": 2021,
    "rating": 7.9,
    "voteCount": 23426,
    "genres": [
      "Action",
      "Adventure",
      "Science Fiction"
    ],
    "runtime": 148,
    "certification": "PG-13",
    "director": "Jon Watts",
    "tagLine": "Enter the Multiverse.",
    "language": "English",
    "trailerYoutubeKey": "FK1aFyCbbBM",
    "cast": [
      {
        "id": 1136406,
        "name": "Tom Holland",
        "character": "Peter Parker / Spider-Man",
        "profilePath": "https://image.tmdb.org/t/p/w185/5OK84Wn1bIEIThFKcVoaN087mLj.jpg"
      },
      {
        "id": 505710,
        "name": "Zendaya",
        "character": "MJ",
        "profilePath": "https://image.tmdb.org/t/p/w185/qGkBlyn1AwQpuFnRARMRwj0iHZp.jpg"
      },
      {
        "id": 71580,
        "name": "Benedict Cumberbatch",
        "character": "Doctor Strange",
        "profilePath": "https://image.tmdb.org/t/p/w185/wz3MRiMmoz6b5X3oSzMRC9nLxY1.jpg"
      },
      {
        "id": 1649152,
        "name": "Jacob Batalon",
        "character": "Ned Leeds",
        "profilePath": "https://image.tmdb.org/t/p/w185/53YhaL4xw4Sb1ssoHkeSSBaO29c.jpg"
      },
      {
        "id": 15277,
        "name": "Jon Favreau",
        "character": "Happy Hogan",
        "profilePath": "https://image.tmdb.org/t/p/w185/tnx7iMVydPQXGOoLsxXl84PXtbA.jpg"
      }
    ]
  },
  {
    "id": 299534,
    "title": "Avengers: Endgame",
    "slug": "avengers-endgame",
    "overview": "After the devastating events of Avengers: Infinity War, the universe is in ruins due to the efforts of the Mad Titan, Thanos. With the help of remaining allies, the Avengers must assemble once more in order to undo Thanos' actions and restore order to the universe once and for all, no matter what consequences may be in store.",
    "posterPath": "https://image.tmdb.org/t/p/w500/bR8ISy1O9XQxqiy0fQFw2BX72RQ.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
    "releaseDate": "2019-04-24",
    "year": 2019,
    "rating": 8.2,
    "voteCount": 29128,
    "genres": [
      "Adventure",
      "Science Fiction",
      "Action"
    ],
    "runtime": 181,
    "certification": "PG-13",
    "director": "Joe Russo",
    "tagLine": "Avenge the fallen.",
    "language": "English",
    "trailerYoutubeKey": "yT94rWnvi2s",
    "cast": [
      {
        "id": 3223,
        "name": "Robert Downey Jr.",
        "character": "Tony Stark / Iron Man",
        "profilePath": "https://image.tmdb.org/t/p/w185/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg"
      },
      {
        "id": 16828,
        "name": "Chris Evans",
        "character": "Steve Rogers / Captain America",
        "profilePath": "https://image.tmdb.org/t/p/w185/3bOGNsHlrswhyW79uvIHH1V43JI.jpg"
      },
      {
        "id": 103,
        "name": "Mark Ruffalo",
        "character": "Bruce Banner / Hulk",
        "profilePath": "https://image.tmdb.org/t/p/w185/5GilHMOt5PAQh6rlUKZzGmaKEI7.jpg"
      },
      {
        "id": 74568,
        "name": "Chris Hemsworth",
        "character": "Thor",
        "profilePath": "https://image.tmdb.org/t/p/w185/piQGdoIQOF3C1EI5cbYZLAW1gfj.jpg"
      },
      {
        "id": 1245,
        "name": "Scarlett Johansson",
        "character": "Natasha Romanoff / Black Widow",
        "profilePath": "https://image.tmdb.org/t/p/w185/tgxYh3jMs5bY2Ub4d2dcp9iaz1R.jpg"
      }
    ]
  },
  {
    "id": 475557,
    "title": "Joker",
    "slug": "joker",
    "overview": "During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City while becoming an infamous psychopathic crime figure.",
    "posterPath": "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/rlay2M5QYvi6igbGcFjq8jxeusY.jpg",
    "releaseDate": "2019-10-01",
    "year": 2019,
    "rating": 8.1,
    "voteCount": 28586,
    "genres": [
      "Crime",
      "Thriller",
      "Drama"
    ],
    "runtime": 122,
    "certification": "PG-13",
    "director": "Todd Phillips",
    "tagLine": "Put on a happy face.",
    "language": "English",
    "trailerYoutubeKey": "-RFFRxcoKfA",
    "cast": [
      {
        "id": 73421,
        "name": "Joaquin Phoenix",
        "character": "Arthur Fleck",
        "profilePath": "https://image.tmdb.org/t/p/w185/u38k3hQBDwNX0VA22aQceDp9Iyv.jpg"
      },
      {
        "id": 380,
        "name": "Robert De Niro",
        "character": "Murray Franklin",
        "profilePath": "https://image.tmdb.org/t/p/w185/cT8htcckIuyI1Lqwt1CvD02ynTh.jpg"
      },
      {
        "id": 1545693,
        "name": "Zazie Beetz",
        "character": "Sophie Dumond",
        "profilePath": "https://image.tmdb.org/t/p/w185/sgxzT54GnvgeMnOZgpQQx9csAdd.jpg"
      },
      {
        "id": 4432,
        "name": "Frances Conroy",
        "character": "Penny Fleck",
        "profilePath": "https://image.tmdb.org/t/p/w185/aJRQAkO24L6bH8qkkE5Iv1nA3gf.jpg"
      },
      {
        "id": 16841,
        "name": "Brett Cullen",
        "character": "Thomas Wayne",
        "profilePath": "https://image.tmdb.org/t/p/w185/4P6TsRcnr9MRbXlCdHitulGM5LT.jpg"
      }
    ]
  },
  {
    "id": 76600,
    "title": "Avatar: The Way of Water",
    "slug": "avatar-the-way-of-water",
    "overview": "Set more than a decade after the events of the first film, learn the story of the Sully family (Jake, Neytiri, and their kids), the trouble that follows them, the lengths they go to keep each other safe, the battles they fight to stay alive, and the tragedies they endure.",
    "posterPath": "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/kJsPVzdyBrYHLomuNv5SJDXUQ2f.jpg",
    "releaseDate": "2022-12-14",
    "year": 2022,
    "rating": 7.6,
    "voteCount": 14820,
    "genres": [
      "Action",
      "Adventure",
      "Science Fiction"
    ],
    "runtime": 192,
    "certification": "PG-13",
    "director": "James Cameron",
    "tagLine": "Return to Pandora.",
    "language": "English",
    "trailerYoutubeKey": "VflTF8XFNgA",
    "cast": [
      {
        "id": 65731,
        "name": "Sam Worthington",
        "character": "Jake Sully",
        "profilePath": "https://image.tmdb.org/t/p/w185/mflBcox36s9ZPbsZPVOuhf6axaJ.jpg"
      },
      {
        "id": 8691,
        "name": "Zoe Saldaña",
        "character": "Neytiri",
        "profilePath": "https://image.tmdb.org/t/p/w185/vQBwmsSOAd0JDaEcZ5p43J9xzsY.jpg"
      },
      {
        "id": 10205,
        "name": "Sigourney Weaver",
        "character": "Kiri",
        "profilePath": "https://image.tmdb.org/t/p/w185/wTSnfktNBLd6kwQxgvkqYw6vEon.jpg"
      },
      {
        "id": 32747,
        "name": "Stephen Lang",
        "character": "Colonel Miles Quaritch",
        "profilePath": "https://image.tmdb.org/t/p/w185/gnO5VfkDgA2fsHweD0622LUY3Hu.jpg"
      },
      {
        "id": 204,
        "name": "Kate Winslet",
        "character": "Ronal",
        "profilePath": "https://image.tmdb.org/t/p/w185/6qNnMsKtKz9si5rabpUEG85UfHp.jpg"
      }
    ]
  },
  {
    "id": 76341,
    "title": "Mad Max: Fury Road",
    "slug": "mad-max-fury-road",
    "overview": "An apocalyptic story set in the furthest reaches of our planet, in a stark desert landscape where humanity is broken, and most everyone is crazed fighting for the necessities of life. Within this world exist two rebels on the run who just might be able to restore order.",
    "posterPath": "https://image.tmdb.org/t/p/w500/ulcAi4dKpAjHwYGS08vNyx9H6I9.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/gqrnQA6Xppdl8vIb2eJc58VC1tW.jpg",
    "releaseDate": "2015-05-13",
    "year": 2015,
    "rating": 7.6,
    "voteCount": 24847,
    "genres": [
      "Action",
      "Adventure",
      "Science Fiction"
    ],
    "runtime": 121,
    "certification": "PG-13",
    "director": "George Miller",
    "tagLine": "The future belongs to the mad.",
    "language": "English",
    "trailerYoutubeKey": "aXlfsF_lb0Y",
    "cast": [
      {
        "id": 2524,
        "name": "Tom Hardy",
        "character": "Max Rockatansky",
        "profilePath": "https://image.tmdb.org/t/p/w185/d81K0RH8UX7tZj49tZaQhZ9ewH.jpg"
      },
      {
        "id": 6885,
        "name": "Charlize Theron",
        "character": "Imperator Furiosa",
        "profilePath": "https://image.tmdb.org/t/p/w185/gd7ShD0yt4bsR2STeQ19KQ6hvXL.jpg"
      },
      {
        "id": 3292,
        "name": "Nicholas Hoult",
        "character": "Nux",
        "profilePath": "https://image.tmdb.org/t/p/w185/pXm8GWTm9eIA8pUGOjvmYjlxamu.jpg"
      },
      {
        "id": 26060,
        "name": "Hugh Keays-Byrne",
        "character": "Immortan Joe",
        "profilePath": "https://image.tmdb.org/t/p/w185/7XSPjKNwmyEPMnmoVSQ42ykMz6M.jpg"
      },
      {
        "id": 1056053,
        "name": "Josh Helman",
        "character": "Slit",
        "profilePath": "https://image.tmdb.org/t/p/w185/1thwLjrgvFv7ifjyVtTKQh23OCh.jpg"
      }
    ]
  },
  {
    "id": 769,
    "title": "GoodFellas",
    "slug": "goodfellas",
    "overview": "The true story of Henry Hill, a half-Irish, half-Sicilian Brooklyn kid who is adopted by neighbourhood gangsters at an early age and climbs the ranks of a Mafia family under the guidance of Jimmy Conway.",
    "posterPath": "https://image.tmdb.org/t/p/w500/9OkCLM73MIU2CrKZbqiT8Ln1wY2.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/gILte6Zd7m1YneIr6MVhh30S9pr.jpg",
    "releaseDate": "1990-09-12",
    "year": 1990,
    "rating": 8.5,
    "voteCount": 14946,
    "genres": [
      "Drama",
      "Crime"
    ],
    "runtime": 145,
    "certification": "PG-13",
    "director": "Martin Scorsese",
    "tagLine": "Three decades of life in the mafia.",
    "language": "English",
    "trailerYoutubeKey": "PTBRNXGQR9Q",
    "cast": [
      {
        "id": 380,
        "name": "Robert De Niro",
        "character": "James Conway",
        "profilePath": "https://image.tmdb.org/t/p/w185/cT8htcckIuyI1Lqwt1CvD02ynTh.jpg"
      },
      {
        "id": 11477,
        "name": "Ray Liotta",
        "character": "Henry Hill",
        "profilePath": "https://image.tmdb.org/t/p/w185/ve9sB0o1MYTaL2SXEisVW2RMkD5.jpg"
      },
      {
        "id": 4517,
        "name": "Joe Pesci",
        "character": "Tommy DeVito",
        "profilePath": "https://image.tmdb.org/t/p/w185/pEHQoL8yOndOq59iXlgsOpUTcTk.jpg"
      },
      {
        "id": 11478,
        "name": "Lorraine Bracco",
        "character": "Karen Hill",
        "profilePath": "https://image.tmdb.org/t/p/w185/tAtpCzN4sTOy1RHpMpJj52zTO4S.jpg"
      },
      {
        "id": 7004,
        "name": "Paul Sorvino",
        "character": "Paul Cicero",
        "profilePath": "https://image.tmdb.org/t/p/w185/1gF0UskusEdDcNaBDJ2CMsz5Agi.jpg"
      }
    ]
  },
  {
    "id": 945961,
    "title": "Alien: Romulus",
    "slug": "alien-romulus",
    "overview": "While scavenging the deep ends of a derelict space station, a group of young space colonizers come face to face with the most terrifying life form in the universe.",
    "posterPath": "https://image.tmdb.org/t/p/w500/2uSWRTtCG336nuBiG8jOTEUKSy8.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/iYqSQaWDttQIQzsxg9xHyg0bttG.jpg",
    "releaseDate": "2024-08-13",
    "year": 2024,
    "rating": 7.2,
    "voteCount": 5005,
    "genres": [
      "Horror",
      "Science Fiction"
    ],
    "runtime": 119,
    "certification": "PG-13",
    "director": "Fede Álvarez",
    "tagLine": "In space, no one can hear you.",
    "language": "English",
    "trailerYoutubeKey": "bQlwYnouC98",
    "cast": [
      {
        "id": 1683343,
        "name": "Cailee Spaeny",
        "character": "Rain",
        "profilePath": "https://image.tmdb.org/t/p/w185/6gUzyMnwo7TjZA7E1Amd1GI8JGw.jpg"
      },
      {
        "id": 2761308,
        "name": "David Jonsson",
        "character": "Andy",
        "profilePath": "https://image.tmdb.org/t/p/w185/2ZZNGZw57KKMrVIr27g7W16G0jV.jpg"
      },
      {
        "id": 2164506,
        "name": "Archie Renaux",
        "character": "Tyler",
        "profilePath": "https://image.tmdb.org/t/p/w185/uTd18t2VJovN2jSJyhuG8Yy3PV6.jpg"
      },
      {
        "id": 1428070,
        "name": "Isabela Merced",
        "character": "Kay",
        "profilePath": "https://image.tmdb.org/t/p/w185/7O5GWIH8IHwU4kGZIhC3JkGDiZr.jpg"
      },
      {
        "id": 2304140,
        "name": "Spike Fearn",
        "character": "Bjorn",
        "profilePath": "https://image.tmdb.org/t/p/w185/o1WcXkDdlN5wdL5WIuGXNpNouZ9.jpg"
      }
    ]
  },
  {
    "id": 1022789,
    "title": "Inside Out 2",
    "slug": "inside-out-2",
    "overview": "Teenager Riley's mind headquarters is undergoing a sudden demolition to make room for something entirely unexpected: new Emotions! Joy, Sadness, Anger, Fear and Disgust, who’ve long been running a successful operation by all accounts, aren’t sure how to feel when Anxiety shows up. And it looks like she’s not alone.",
    "posterPath": "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/p5ozvmdgsmbWe0H8Xk7Rc8SCwAB.jpg",
    "releaseDate": "2024-06-11",
    "year": 2024,
    "rating": 7.5,
    "voteCount": 7110,
    "genres": [
      "Animation",
      "Adventure",
      "Comedy",
      "Family"
    ],
    "runtime": 97,
    "certification": "PG-13",
    "director": "Kelsey Mann",
    "tagLine": "Make room for new emotions.",
    "language": "English",
    "trailerYoutubeKey": "QGFELnpig2M",
    "cast": [
      {
        "id": 56322,
        "name": "Amy Poehler",
        "character": "Joy (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/rwmvRonpluV6dCPiQissYrchvSD.jpg"
      },
      {
        "id": 1903874,
        "name": "Maya Hawke",
        "character": "Anxiety (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/7oihORN6wlSC9qKULcpVq7Kqv1l.jpg"
      },
      {
        "id": 3020876,
        "name": "Kensington Tallman",
        "character": "Riley (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/aS3xM79dmg6bxw9uNqTxRdoze5H.jpg"
      },
      {
        "id": 51998,
        "name": "Liza Lapira",
        "character": "Disgust (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/o3jvQAGWtxi5rEycslhC6CY8BWX.jpg"
      },
      {
        "id": 25147,
        "name": "Tony Hale",
        "character": "Fear (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/3dEyZgTye0Ec17VGKp0mJ3aU6ty.jpg"
      }
    ]
  },
  {
    "id": 244786,
    "title": "Whiplash",
    "slug": "whiplash",
    "overview": "Under the direction of a ruthless instructor, a talented young drummer begins to pursue perfection at any cost, even his humanity.",
    "posterPath": "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/fRGxZuo7jJUWQsVg9PREb98Aclp.jpg",
    "releaseDate": "2014-10-10",
    "year": 2014,
    "rating": 8.4,
    "voteCount": 17301,
    "genres": [
      "Drama",
      "Music",
      "Thriller"
    ],
    "runtime": 107,
    "certification": "PG-13",
    "director": "Damien Chazelle",
    "tagLine": "Do your best, he said…",
    "language": "English",
    "trailerYoutubeKey": "Q7kZy3T6vRM",
    "cast": [
      {
        "id": 996701,
        "name": "Miles Teller",
        "character": "Andrew",
        "profilePath": "https://image.tmdb.org/t/p/w185/kDf3sW3USjEBDQ3Ua7lbwOfwty6.jpg"
      },
      {
        "id": 18999,
        "name": "J.K. Simmons",
        "character": "Fletcher",
        "profilePath": "https://image.tmdb.org/t/p/w185/ScmKoJ9eiSUOthAt1PDNLi8Fkw.jpg"
      },
      {
        "id": 781,
        "name": "Paul Reiser",
        "character": "Jim",
        "profilePath": "https://image.tmdb.org/t/p/w185/rGryzG00uSk8LsidacSBXVgo3iv.jpg"
      },
      {
        "id": 129104,
        "name": "Melissa Benoist",
        "character": "Nicole",
        "profilePath": "https://image.tmdb.org/t/p/w185/1F0fCPNhb5W0WyFe8Tszfbx1DEp.jpg"
      },
      {
        "id": 970216,
        "name": "Austin Stowell",
        "character": "Ryan",
        "profilePath": "https://image.tmdb.org/t/p/w185/At09XQpVXnChgedNsxu4ceR5W9i.jpg"
      }
    ]
  },
  {
    "id": 98,
    "title": "Gladiator",
    "slug": "gladiator",
    "overview": "After the death of Emperor Marcus Aurelius, his devious son takes power and demotes Maximus, one of Rome's most capable generals who Marcus preferred. Eventually, Maximus is forced to become a gladiator and battle to the death against other men for the amusement of paying audiences.",
    "posterPath": "https://image.tmdb.org/t/p/w500/aDb548BOkFfI4nFm0kx8A3Ezh7H.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/Ar7QuJ7sJEiC0oP3I8fKBKIQD9u.jpg",
    "releaseDate": "2000-05-04",
    "year": 2000,
    "rating": 8.2,
    "voteCount": 21750,
    "genres": [
      "Action",
      "Drama",
      "Adventure"
    ],
    "runtime": 155,
    "certification": "PG-13",
    "director": "Ridley Scott",
    "tagLine": "What we do in life echoes in eternity.",
    "language": "English",
    "trailerYoutubeKey": "P5ieIbInFpg",
    "cast": [
      {
        "id": 934,
        "name": "Russell Crowe",
        "character": "Maximus",
        "profilePath": "https://image.tmdb.org/t/p/w185/3IBZF0qCZMZ7zJYlgrH0sQzNZV.jpg"
      },
      {
        "id": 73421,
        "name": "Joaquin Phoenix",
        "character": "Commodus",
        "profilePath": "https://image.tmdb.org/t/p/w185/u38k3hQBDwNX0VA22aQceDp9Iyv.jpg"
      },
      {
        "id": 935,
        "name": "Connie Nielsen",
        "character": "Lucilla",
        "profilePath": "https://image.tmdb.org/t/p/w185/gSQ3O3PJ6ly6nT63joOtfZyscFP.jpg"
      },
      {
        "id": 936,
        "name": "Oliver Reed",
        "character": "Proximo",
        "profilePath": "https://image.tmdb.org/t/p/w185/dWfotc1X71wNCGyPO9hXpv8U9Gw.jpg"
      },
      {
        "id": 194,
        "name": "Richard Harris",
        "character": "Marcus Aurelius",
        "profilePath": "https://image.tmdb.org/t/p/w185/oJIS8QUOCfLUhsfK7kROkLHVyJh.jpg"
      }
    ]
  },
];

export const CURATED_SERIES: Series[] = [
  {
    id: 1396,
    title: 'Breaking Bad',
    slug: 'breaking-bad',
    overview:
      'Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of two years left to live. He chooses to enter the dangerous world of drugs and crime with ex-student Jesse Pinkman to secure his family\'s financial future.',
    posterPath: 'https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg',
    firstAirDate: '2008-01-20',
    year: 2008,
    rating: 9.5,
    seasonsCount: 5,
    episodesCount: 62,
    genres: ['Drama', 'Crime', 'Thriller'],
    certification: 'TV-MA',
    creator: 'Vince Gilligan',
    status: 'Ended',
    network: 'AMC',
    trailerYoutubeKey: 'HhesaQXLuRY',
    similarSlugs: ['stranger-things', 'the-last-of-us', 'succession'],
    cast: [
      { id: 17419, name: "Bryan Cranston", character: "Walter White", profilePath: "https://image.tmdb.org/t/p/w185/7Jahy5LZX2Fo8fGJltMreAI49hC.jpg" },
      { id: 84497, name: "Aaron Paul", character: "Jesse Pinkman", profilePath: "https://image.tmdb.org/t/p/w185/8Ac9uuoYwZoYVAIJfRLzzLsGGJn.jpg" },
      { id: 134531, name: "Anna Gunn", character: "Skyler White", profilePath: "https://image.tmdb.org/t/p/w185/adppyeu1a4REN3khtgmXusrapFi.jpg" },
      { id: 209674, name: "RJ Mitte", character: "Walter White Jr.", profilePath: "https://image.tmdb.org/t/p/w185/sNPA92ZrssYhlaB1UA2pWcLD9db.jpg" },
      { id: 14329, name: "Dean Norris", character: "Hank Schrader", profilePath: "https://image.tmdb.org/t/p/w185/mKRrEbsxAX3ro700HsViFArRM7l.jpg" },
    ],
  },
  {
    id: 66732,
    title: 'Stranger Things',
    slug: 'stranger-things',
    overview:
      'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl with telekinetic powers.',
    posterPath: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
    firstAirDate: '2016-07-15',
    year: 2016,
    rating: 8.7,
    seasonsCount: 4,
    episodesCount: 34,
    genres: ['Sci-Fi', 'Mystery', 'Drama', 'Horror'],
    certification: 'TV-14',
    creator: 'The Duffer Brothers',
    status: 'Returning Series',
    network: 'Netflix',
    trailerYoutubeKey: 'b9EkMc79ZSU',
    similarSlugs: ['breaking-bad', 'the-last-of-us'],
    cast: [
      { id: 1920, name: "Winona Ryder", character: "Joyce Byers", profilePath: "https://image.tmdb.org/t/p/w185/8RVrlgtua8b53wmK7oZAAkm0N5O.jpg" },
      { id: 35029, name: "David Harbour", character: "Jim Hopper", profilePath: "https://image.tmdb.org/t/p/w185/qMFtMWlYVtFVyBoBhX5IoA5sN5a.jpg" },
      { id: 1356210, name: "Millie Bobby Brown", character: "Eleven / Jane Hopper", profilePath: "https://image.tmdb.org/t/p/w185/8qasWpPYwiBgPw5Sn54YzN7q5uI.jpg" },
      { id: 1442069, name: "Finn Wolfhard", character: "Mike Wheeler", profilePath: "https://image.tmdb.org/t/p/w185/vgjd34eWfVL6GsLHwiwcAsjWLmo.jpg" },
      { id: 1653291, name: "Gaten Matarazzo", character: "Dustin Henderson", profilePath: "https://image.tmdb.org/t/p/w185/alVT7oDp8N5G9WLIApI9jqeuqHq.jpg" },
    ],
  },
  {
    id: 100088,
    title: 'The Last of Us',
    slug: 'the-last-of-us',
    overview:
      'Twenty years after modern civilization has been destroyed by a fungal pandemic, Joel, a hardened survivor, is hired to smuggle Ellie, a 14-year-old girl, out of an oppressive quarantine zone. What starts as a small job soon becomes a brutal, heartbreaking journey.',
    posterPath: 'https://image.tmdb.org/t/p/w500/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/lY2DhbA7Hy44fAKddr06UrXWWaQ.jpg',
    firstAirDate: '2023-01-15',
    year: 2023,
    rating: 8.8,
    seasonsCount: 2,
    episodesCount: 16,
    genres: ['Drama', 'Sci-Fi', 'Action'],
    certification: 'TV-MA',
    creator: 'Craig Mazin & Neil Druckmann',
    status: 'Returning Series',
    network: 'HBO',
    trailerYoutubeKey: 'uLtkt8BonwM',
    similarSlugs: ['breaking-bad', 'shogun'],
    cast: [
      { id: 1668004, name: "Bella Ramsey", character: "Ellie Williams", profilePath: "https://image.tmdb.org/t/p/w185/vDbgxc7RYawpB1wK7JDEj62j06H.jpg" },
      { id: 111016, name: "Gabriel Luna", character: "Tommy Miller", profilePath: "https://image.tmdb.org/t/p/w185/bIPORtYxTJPEUJIThbZrpqf4A11.jpg" },
      { id: 1428070, name: "Isabela Merced", character: "Dina", profilePath: "https://image.tmdb.org/t/p/w185/7O5GWIH8IHwU4kGZIhC3JkGDiZr.jpg" },
      { id: 2569691, name: "Young Mazino", character: "Jesse", profilePath: "https://image.tmdb.org/t/p/w185/cRuVRx1DMe2hBkz5pssVqdpCtaQ.jpg" },
    ],
  },
  {
    id: 76331,
    title: 'Succession',
    slug: 'succession',
    overview:
      'The Roy family is known for controlling the biggest media and entertainment company in the world. However, their world changes when their aging father steps down from the company, igniting a cutthroat succession war.',
    posterPath: 'https://image.tmdb.org/t/p/w500/z0XiwdrCQ9yVIr4O0pxzaAYRxdW.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/d87JXX3DLkRJMfm5StCmmnmhHuX.jpg',
    firstAirDate: '2018-06-03',
    year: 2018,
    rating: 8.9,
    seasonsCount: 4,
    episodesCount: 39,
    genres: ['Drama', 'Business'],
    certification: 'TV-MA',
    creator: 'Jesse Armstrong',
    status: 'Ended',
    network: 'HBO',
    trailerYoutubeKey: 'OzYxJV_rmE8',
    similarSlugs: ['breaking-bad', 'shogun'],
    cast: [
      { id: 239271, name: "Jeremy Strong", character: "Kendall Roy", profilePath: "https://image.tmdb.org/t/p/w185/jcMhXWICSi4QjQttJVhFSiKVvpF.jpg" },
      { id: 18793, name: "Kieran Culkin", character: "Roman Roy", profilePath: "https://image.tmdb.org/t/p/w185/b5EC4nziLhBRX4GOcYx2BdS3FTt.jpg" },
      { id: 235416, name: "Sarah Snook", character: "Siobhan 'Shiv' Roy", profilePath: "https://image.tmdb.org/t/p/w185/w9xv72oaTISLgeT381fU4Jor9GV.jpg" },
      { id: 1248, name: "Brian Cox", character: "Logan Roy", profilePath: "https://image.tmdb.org/t/p/w185/scSjbFCTRngXlkJRoKptM5kQGw7.jpg" },
      { id: 15576, name: "Matthew Macfadyen", character: "Tom Wambsgans", profilePath: "https://image.tmdb.org/t/p/w185/sFaIfkykJdftwrc3BdEfpdg2mYW.jpg" },
    ],
  },
  {
    id: 126308,
    title: 'Shōgun',
    slug: 'shogun',
    overview:
      'In feudal Japan in the year 1600, Lord Yoshii Toranaga fights for his life as his enemies on the Council of Regents unite against him, when a mysterious European ship is found marooned in a nearby fishing village.',
    posterPath: 'https://image.tmdb.org/t/p/w500/7O4iVfOMQmdCSxhOg1WnzG1AgYT.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/bwSmgmd90hCWwqOKQYTEraeOZhJ.jpg',
    firstAirDate: '2024-02-27',
    year: 2024,
    rating: 8.8,
    seasonsCount: 1,
    episodesCount: 10,
    genres: ['Drama', 'History', 'War'],
    certification: 'TV-MA',
    creator: 'Rachel Kondo & Justin Marks',
    status: 'Returning Series',
    network: 'FX / Hulu',
    trailerYoutubeKey: 'yZNHDERaYnU',
    similarSlugs: ['succession', 'the-last-of-us'],
    cast: [
      { id: 9195, name: "Hiroyuki Sanada", character: "Yoshii Toranaga", profilePath: "https://image.tmdb.org/t/p/w185/SOwDxhGnRccP2lAtssQ7TxCzOe.jpg" },
      { id: 1363054, name: "Cosmo Jarvis", character: "John Blackthorne", profilePath: "https://image.tmdb.org/t/p/w185/1kgghZ558CxZCJip5ufO6BAqUGp.jpg" },
      { id: 1434487, name: "Anna Sawai", character: "Toda Mariko", profilePath: "https://image.tmdb.org/t/p/w185/6uFaCOupDTPRnTiedveTUvjOikC.jpg" },
      { id: 13275, name: "Tadanobu Asano", character: "Kashigi Yabushige", profilePath: "https://image.tmdb.org/t/p/w185/3CBpfGRcPq1jEeYr51TiOiNbZzT.jpg" },
      { id: 1082509, name: "Takehiro Hira", character: "Ishido Kazunari", profilePath: "https://image.tmdb.org/t/p/w185/f8UK7xqwkfpIZiECcDgc0AErkj6.jpg" },
    ],
  },
  {
    id: 136315,
    title: 'The Bear',
    slug: 'the-bear',
    overview:
      'A young fine-dining chef comes home to Chicago to run his family Italian beef sandwich shop after a tragic death. A world away from what he is used to, Carmy must balance the soul-crushing reality of small business ownership and family friction.',
    posterPath: 'https://image.tmdb.org/t/p/w500/eKfVzzEazSIjJMrw9ADa2x8ksLz.jpg',
    backdropPath: 'https://image.tmdb.org/t/p/w1280/aJtG4txtmiRHwAAqENQHZvBs6kY.jpg',
    firstAirDate: '2022-06-23',
    year: 2022,
    rating: 8.7,
    seasonsCount: 3,
    episodesCount: 28,
    genres: ['Comedy', 'Drama'],
    certification: 'TV-MA',
    creator: 'Christopher Storer',
    status: 'Returning Series',
    network: 'FX / Hulu',
    trailerYoutubeKey: 'y-c1a3PzC94',
    similarSlugs: ['succession', 'breaking-bad'],
    cast: [
      { id: 206905, name: "Jeremy Allen White", character: "Carmen 'Carmy' Berzatto", profilePath: "https://image.tmdb.org/t/p/w185/pXRADDRhprgaQ4Bri44NH3bYeu6.jpg" },
      { id: 21042, name: "Ebon Moss-Bachrach", character: "Richard 'Richie' Jerimovich", profilePath: "https://image.tmdb.org/t/p/w185/xD8GVNayMpiTZxLfahy2DseYcQq.jpg" },
      { id: 2195140, name: "Ayo Edebiri", character: "Sydney Adamu", profilePath: "https://image.tmdb.org/t/p/w185/wrqYWaAmVPM2yueEEQUtMo6kCp2.jpg" },
      { id: 2320708, name: "Lionel Boyce", character: "Marcus Brooks", profilePath: "https://image.tmdb.org/t/p/w185/hpIxX5nkfA3pWCW8rYkEUCSBVyS.jpg" },
      { id: 1240486, name: "Abby Elliott", character: "Natalie 'Sugar' Berzatto", profilePath: "https://image.tmdb.org/t/p/w185/v7h08EsTce2pLHkZiaFe1QRuYbU.jpg" },
    ],
  },
  {
    "id": 1399,
    "title": "Game of Thrones",
    "slug": "game-of-thrones",
    "overview": "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest north. Amidst the war, a neglected military order of misfits, the Night's Watch, is all that stands between the realms of men and icy horrors beyond.",
    "posterPath": "https://image.tmdb.org/t/p/w500/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/zZqpAXxVSBtxV9qPBcscfXBcL2w.jpg",
    "firstAirDate": "2011-04-17",
    "year": 2011,
    "rating": 8.5,
    "seasonsCount": 8,
    "episodesCount": 73,
    "genres": [
      "Sci-Fi & Fantasy",
      "Drama",
      "Action & Adventure"
    ],
    "certification": "TV-MA",
    "creator": "David Benioff",
    "status": "Ended",
    "network": "HBO",
    "trailerYoutubeKey": "KPLWWIOCOOQ",
    "cast": [
      {
        "id": 22970,
        "name": "Peter Dinklage",
        "character": "Tyrion 'The Halfman' Lannister",
        "profilePath": "https://image.tmdb.org/t/p/w185/9CAd7wr8QZyIN0E7nm8v1B6WkGn.jpg"
      },
      {
        "id": 239019,
        "name": "Kit Harington",
        "character": "Jon Snow",
        "profilePath": "https://image.tmdb.org/t/p/w185/iGXlJbExWwZmo9sUDsYuzf4Sv4y.jpg"
      },
      {
        "id": 12795,
        "name": "Nikolaj Coster-Waldau",
        "character": "Sir Jaime 'Kingslayer' Lannister",
        "profilePath": "https://image.tmdb.org/t/p/w185/rpFOERbHkj7GWxkinUNiQ76sSGk.jpg"
      },
      {
        "id": 17286,
        "name": "Lena Headey",
        "character": "Cersei Lannister",
        "profilePath": "https://image.tmdb.org/t/p/w185/cDyZLf8ddz0EgoUjpv4jjzy7qxA.jpg"
      },
      {
        "id": 1223786,
        "name": "Emilia Clarke",
        "character": "Daenerys Targaryen",
        "profilePath": "https://image.tmdb.org/t/p/w185/iFY6t7Ux9r70WB7Sp0TTVz6eGtm.jpg"
      }
    ]
  },
  {
    "id": 94997,
    "title": "House of the Dragon",
    "slug": "house-of-the-dragon",
    "overview": "The Targaryen dynasty is at the absolute apex of its power, with more than 15 dragons under their yoke. Most empires crumble from such heights. In the case of the Targaryens, their slow fall begins when King Viserys breaks with a century of tradition by naming his daughter Rhaenyra heir to the Iron Throne. But when Viserys later fathers a son, the court is shocked when Rhaenyra retains her status as his heir, and seeds of division sow friction across the realm.",
    "posterPath": "https://image.tmdb.org/t/p/w500/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/577eXC8wFQT0eUrJcgznSiFPRmk.jpg",
    "firstAirDate": "2022-08-21",
    "year": 2022,
    "rating": 8.4,
    "seasonsCount": 3,
    "episodesCount": 26,
    "genres": [
      "Sci-Fi & Fantasy",
      "Drama",
      "Action & Adventure"
    ],
    "certification": "TV-MA",
    "creator": "George R.R. Martin",
    "status": "Returning Series",
    "network": "HBO",
    "trailerYoutubeKey": "blHoET7H0TY",
    "cast": [
      {
        "id": 136532,
        "name": "Matt Smith",
        "character": "Prince Daemon Targaryen",
        "profilePath": "https://image.tmdb.org/t/p/w185/wxMdHj4UA6LgIU5MiA7CKySZeVU.jpg"
      },
      {
        "id": 2121005,
        "name": "Emma D'Arcy",
        "character": "Queen Rhaenyra Targaryen",
        "profilePath": "https://image.tmdb.org/t/p/w185/9Zlmb7VmtVCxkLq5yqFFRRxCaED.jpg"
      },
      {
        "id": 1173984,
        "name": "Olivia Cooke",
        "character": "Queen Alicent Hightower",
        "profilePath": "https://image.tmdb.org/t/p/w185/wf71ctooNlVmiT8dxx0QmRAzyiX.jpg"
      },
      {
        "id": 1205278,
        "name": "James Norton",
        "character": "Lord Ormund Hightower",
        "profilePath": "https://image.tmdb.org/t/p/w185/9aoZjSVw6jTvV4ioi7KdH1wfgC2.jpg"
      },
      {
        "id": 55412,
        "name": "Steve Toussaint",
        "character": "Lord Corlys 'The Sea Snake' Velaryon",
        "profilePath": "https://image.tmdb.org/t/p/w185/9rJafPDkQP8YuLy9iY5v19ZfMIW.jpg"
      }
    ]
  },
  {
    "id": 60574,
    "title": "Peaky Blinders",
    "slug": "peaky-blinders",
    "overview": "A gangster family epic set in 1919 Birmingham, England and centered on a gang who sew razor blades in the peaks of their caps, and their fierce boss Tommy Shelby, who means to move up in the world.",
    "posterPath": "https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/dzq83RHwQcnP6WGJ6YkenIqeaa5.jpg",
    "firstAirDate": "2013-09-12",
    "year": 2013,
    "rating": 8.5,
    "seasonsCount": 6,
    "episodesCount": 36,
    "genres": [
      "Drama",
      "Crime"
    ],
    "certification": "TV-MA",
    "creator": "Steven Knight",
    "status": "Ended",
    "network": "BBC One",
    "trailerYoutubeKey": "EM12mcTEI88",
    "cast": [
      {
        "id": 2037,
        "name": "Cillian Murphy",
        "character": "Thomas Shelby",
        "profilePath": "https://image.tmdb.org/t/p/w185/2lKs67r7FI4bPu0AXxMUJZxmUXn.jpg"
      },
      {
        "id": 220448,
        "name": "Paul Anderson",
        "character": "Arthur Shelby",
        "profilePath": "https://image.tmdb.org/t/p/w185/nds5rTBZvJ4rEsP4N6OaoEgQDkW.jpg"
      },
      {
        "id": 1088620,
        "name": "Sophie Rundle",
        "character": "Ada Shelby",
        "profilePath": "https://image.tmdb.org/t/p/w185/8kZTjHZcvmGo1W53DXM2mjXex2A.jpg"
      },
      {
        "id": 1167897,
        "name": "Natasha O'Keeffe",
        "character": "Lizzie Stark",
        "profilePath": "https://image.tmdb.org/t/p/w185/tOX10C02tSFnOSra8a8rGuA6QZ5.jpg"
      }
    ]
  },
  {
    "id": 87108,
    "title": "Chernobyl",
    "slug": "chernobyl",
    "overview": "The true story of one of the worst man-made catastrophes in history: the catastrophic nuclear accident at Chernobyl. A tale of the brave men and women who sacrificed to save Europe from unimaginable disaster.",
    "posterPath": "https://image.tmdb.org/t/p/w500/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/900tHlUYUkp7Ol04XFSoAaEIXcT.jpg",
    "firstAirDate": "2019-05-06",
    "year": 2019,
    "rating": 8.7,
    "seasonsCount": 1,
    "episodesCount": 5,
    "genres": [
      "Drama"
    ],
    "certification": "TV-MA",
    "creator": "Craig Mazin",
    "status": "Ended",
    "network": "HBO",
    "trailerYoutubeKey": "s9APLXM9Ei8",
    "cast": [
      {
        "id": 15440,
        "name": "Jared Harris",
        "character": "Valery Legasov",
        "profilePath": "https://image.tmdb.org/t/p/w185/r9nIq0jPz1oBm4WwtlZhqlsX8p0.jpg"
      },
      {
        "id": 1640,
        "name": "Stellan Skarsgård",
        "character": "Boris Shcherbina",
        "profilePath": "https://image.tmdb.org/t/p/w185/mW7xmtGV4y79kQGn0zkKVGDMAmw.jpg"
      },
      {
        "id": 1639,
        "name": "Emily Watson",
        "character": "Ulana Khomyuk",
        "profilePath": "https://image.tmdb.org/t/p/w185/bd0qiJXHoLNpkCqABsh67AKRtjC.jpg"
      },
      {
        "id": 52888,
        "name": "Paul Ritter",
        "character": "Anatoly Dyatlov",
        "profilePath": "https://image.tmdb.org/t/p/w185/hYRSjC5vxrIFZ5sx1rM6V4ZEI8G.jpg"
      },
      {
        "id": 1498158,
        "name": "Jessie Buckley",
        "character": "Lyudmilla Ignatenko",
        "profilePath": "https://image.tmdb.org/t/p/w185/qbz9175DERSqsCQeYWGJWwqb38z.jpg"
      }
    ]
  },
  {
    "id": 60059,
    "title": "Better Call Saul",
    "slug": "better-call-saul",
    "overview": "Six years before Saul Goodman meets Walter White. We meet him when the man who will become Saul Goodman is known as Jimmy McGill, a small-time lawyer searching for his destiny, and, more immediately, hustling to make ends meet. Working alongside, and, often, against Jimmy, is “fixer” Mike Ehrmantraut. The series tracks Jimmy’s transformation into Saul Goodman, the man who puts “criminal” in “criminal lawyer\".",
    "posterPath": "https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/rfxryDIv8huejujg4JueDJx8zCz.jpg",
    "firstAirDate": "2015-02-08",
    "year": 2015,
    "rating": 8.7,
    "seasonsCount": 6,
    "episodesCount": 63,
    "genres": [
      "Crime",
      "Drama"
    ],
    "certification": "TV-MA",
    "creator": "Vince Gilligan",
    "status": "Ended",
    "network": "AMC",
    "trailerYoutubeKey": "HN4oydykJFc",
    "cast": [
      {
        "id": 59410,
        "name": "Bob Odenkirk",
        "character": "Jimmy McGill",
        "profilePath": "https://image.tmdb.org/t/p/w185/rF0Lb6SBhGSTvjRffmlKRSeI3jE.jpg"
      },
      {
        "id": 783,
        "name": "Jonathan Banks",
        "character": "Mike Ehrmantraut",
        "profilePath": "https://image.tmdb.org/t/p/w185/bswk26L13PvY4iMTwUTAsepXCLv.jpg"
      },
      {
        "id": 62765,
        "name": "Rhea Seehorn",
        "character": "Kim Wexler",
        "profilePath": "https://image.tmdb.org/t/p/w185/tql4gvY8NfYvmAdmdp1olkwJnrq.jpg"
      },
      {
        "id": 76855,
        "name": "Tony Dalton",
        "character": "Lalo Salamanca",
        "profilePath": "https://image.tmdb.org/t/p/w185/vWteTJu9Dyrax7gQq8ndTjx5s6V.jpg"
      },
      {
        "id": 4808,
        "name": "Giancarlo Esposito",
        "character": "Gus Fring",
        "profilePath": "https://image.tmdb.org/t/p/w185/MJOo4QZgMAb3y8QzOUDVFQusQZ.jpg"
      }
    ]
  },
  {
    "id": 95396,
    "title": "Severance",
    "slug": "severance",
    "overview": "Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives. When a mysterious colleague appears outside of work, it begins a journey to discover the truth about their jobs.",
    "posterPath": "https://image.tmdb.org/t/p/w500/pPHpeI2X1qEd1CS1SeyrdhZ4qnT.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/ixgFmf1X59PUZam2qbAfskx2gQr.jpg",
    "firstAirDate": "2022-02-17",
    "year": 2022,
    "rating": 8.4,
    "seasonsCount": 3,
    "episodesCount": 19,
    "genres": [
      "Drama",
      "Mystery",
      "Sci-Fi & Fantasy"
    ],
    "certification": "TV-MA",
    "creator": "Dan Erickson",
    "status": "Returning Series",
    "network": "Apple TV",
    "trailerYoutubeKey": "xEQP4VVuyrY",
    "cast": [
      {
        "id": 36801,
        "name": "Adam Scott",
        "character": "Mark Scout",
        "profilePath": "https://image.tmdb.org/t/p/w185/b82C29R6fGiPoqIglQ4lzS6q2YX.jpg"
      },
      {
        "id": 973497,
        "name": "Britt Lower",
        "character": "Helly Riggs",
        "profilePath": "https://image.tmdb.org/t/p/w185/5XIcTMDSyj7hRICQAcnY9U83ujF.jpg"
      },
      {
        "id": 2028037,
        "name": "Tramell Tillman",
        "character": "Seth Milchick",
        "profilePath": "https://image.tmdb.org/t/p/w185/bGb9u59fTIweCAdF0btl5cGqo26.jpg"
      },
      {
        "id": 1838225,
        "name": "Zach Cherry",
        "character": "Dylan George",
        "profilePath": "https://image.tmdb.org/t/p/w185/fT3Wv8ef0Vn0daHWAObCp2Bd4Y.jpg"
      },
      {
        "id": 4687,
        "name": "Patricia Arquette",
        "character": "Harmony Cobel",
        "profilePath": "https://image.tmdb.org/t/p/w185/jeThSouMatiuRiLkjDvSBLHpmq0.jpg"
      }
    ]
  },
  {
    "id": 93405,
    "title": "Squid Game",
    "slug": "squid-game",
    "overview": "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits — with deadly high stakes.",
    "posterPath": "https://image.tmdb.org/t/p/w500/1QdXdRYfktUSONkl1oD5gc6Be0s.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/2meX1nMdScFOoV4370rqHWKmXhY.jpg",
    "firstAirDate": "2021-09-17",
    "year": 2021,
    "rating": 7.9,
    "seasonsCount": 3,
    "episodesCount": 22,
    "genres": [
      "Action & Adventure",
      "Mystery",
      "Drama"
    ],
    "certification": "TV-MA",
    "creator": "Hwang Dong-hyuk",
    "status": "Ended",
    "network": "Netflix",
    "trailerYoutubeKey": "oqxAJKy0ii4",
    "cast": [
      {
        "id": 73249,
        "name": "Lee Jung-jae",
        "character": "Seong Gi-hun / Player 456",
        "profilePath": "https://image.tmdb.org/t/p/w185/lx8oiTXL9lIx78KOXlrlvNfoz43.jpg"
      },
      {
        "id": 1296713,
        "name": "Yim Si-wan",
        "character": "Lee Myung-gi / Player 333",
        "profilePath": "https://image.tmdb.org/t/p/w185/xhItkYqo5DnFunTLBe65npwi0Me.jpg"
      },
      {
        "id": 1557181,
        "name": "Wi Ha-jun",
        "character": "Detective Hwang Jun-ho",
        "profilePath": "https://image.tmdb.org/t/p/w185/tEZuIaMESdBw4LfNq3vshGR4VlP.jpg"
      },
      {
        "id": 2359937,
        "name": "Jo Yuri",
        "character": "Kim Jun-hee / Player 222",
        "profilePath": "https://image.tmdb.org/t/p/w185/4GwoDQFPwpaKldOTpGrIJUzBa9h.jpg"
      },
      {
        "id": 25002,
        "name": "Lee Byung-hun",
        "character": "Front Man / Hwang In-ho",
        "profilePath": "https://image.tmdb.org/t/p/w185/5p5LDbZtnKhXDZL5227ExukbnRo.jpg"
      }
    ]
  },
  {
    "id": 1398,
    "title": "The Sopranos",
    "slug": "the-sopranos",
    "overview": "The story of New Jersey-based Italian-American mobster Tony Soprano and the difficulties he faces as he tries to balance the conflicting requirements of his home life and the criminal organization he heads. Those difficulties are often highlighted through his ongoing professional relationship with psychiatrist Jennifer Melfi. The show features Tony's family members and Mafia associates in prominent roles and story arcs, most notably his wife Carmela and his cousin and protégé Christopher Moltisanti.",
    "posterPath": "https://image.tmdb.org/t/p/w500/rTc7ZXdroqjkKivFPvCPX0Ru7uw.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/lNpkvX2s8LGB0mjGODMT4o6Up7j.jpg",
    "firstAirDate": "1999-01-10",
    "year": 1999,
    "rating": 8.7,
    "seasonsCount": 6,
    "episodesCount": 86,
    "genres": [
      "Crime",
      "Drama"
    ],
    "certification": "TV-MA",
    "creator": "David Chase",
    "status": "Ended",
    "network": "HBO",
    "trailerYoutubeKey": "Q8cBFvpqmH0",
    "cast": [
      {
        "id": 4691,
        "name": "James Gandolfini",
        "character": "Tony Soprano",
        "profilePath": "https://image.tmdb.org/t/p/w185/vhtsFJZcfHdeDkFBoWMDzOS6xrP.jpg"
      },
      {
        "id": 36190,
        "name": "Edie Falco",
        "character": "Carmela Soprano",
        "profilePath": "https://image.tmdb.org/t/p/w185/jS2Hnr5OmntpX0J7EpH70zAG0mz.jpg"
      },
      {
        "id": 99241,
        "name": "Jamie-Lynn Sigler",
        "character": "Meadow Soprano",
        "profilePath": "https://image.tmdb.org/t/p/w185/Aur8H7qOzDUr9cRaqqOsCE5kLJp.jpg"
      },
      {
        "id": 1218240,
        "name": "Robert Iler",
        "character": "A.J. Soprano",
        "profilePath": "https://image.tmdb.org/t/p/w185/vfTbVoV1Bp2fcDVHaGOIiQppk3J.jpg"
      },
      {
        "id": 11478,
        "name": "Lorraine Bracco",
        "character": "Jennifer Melfi",
        "profilePath": "https://image.tmdb.org/t/p/w185/tAtpCzN4sTOy1RHpMpJj52zTO4S.jpg"
      }
    ]
  },
  {
    "id": 70523,
    "title": "Dark",
    "slug": "dark",
    "overview": "A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.",
    "posterPath": "https://image.tmdb.org/t/p/w500/wiiyc3m6HKaQhFBYeuM7ySCNQsG.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/3jDXL4Xvj3AzDOF6UH1xeyHW8MH.jpg",
    "firstAirDate": "2017-12-01",
    "year": 2017,
    "rating": 8.4,
    "seasonsCount": 3,
    "episodesCount": 26,
    "genres": [
      "Crime",
      "Drama",
      "Sci-Fi & Fantasy",
      "Mystery"
    ],
    "certification": "TV-MA",
    "creator": "Baran bo Odar",
    "status": "Ended",
    "network": "Netflix",
    "trailerYoutubeKey": "pi2k1u6eZuI",
    "cast": [
      {
        "id": 1037348,
        "name": "Louis Hofmann",
        "character": "Jonas Kahnwald",
        "profilePath": "https://image.tmdb.org/t/p/w185/m3Mo38afbKmy9EOsfmUagvTFM9q.jpg"
      }
    ]
  },
  {
    "id": 94605,
    "title": "Arcane",
    "slug": "arcane",
    "overview": "Amid the stark discord of twin cities Piltover and Zaun, two sisters fight on rival sides of a war between magic technologies and clashing convictions.",
    "posterPath": "https://image.tmdb.org/t/p/w500/87C0wecB8bHb1PsrKBI4kJiEkgV.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/5cvnxEHT3e39DvT6ARw4GNCFrB0.jpg",
    "firstAirDate": "2021-11-06",
    "year": 2021,
    "rating": 8.7,
    "seasonsCount": 2,
    "episodesCount": 18,
    "genres": [
      "Animation",
      "Action & Adventure",
      "Sci-Fi & Fantasy"
    ],
    "certification": "TV-MA",
    "creator": "Christian Linke",
    "status": "Ended",
    "network": "Netflix",
    "trailerYoutubeKey": "W4gLFBNGgiY",
    "cast": [
      {
        "id": 130640,
        "name": "Hailee Steinfeld",
        "character": "Vi (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/qDInsG0cxWNxS1X4t59TBZ5S6x5.jpg"
      },
      {
        "id": 989325,
        "name": "Ella Purnell",
        "character": "Jinx (voice)",
        "profilePath": "https://image.tmdb.org/t/p/w185/jqrYg35GHuMGwGqEVUthqTLQnay.jpg"
      }
    ]
  },
  {
    "id": 63351,
    "title": "Narcos",
    "slug": "narcos",
    "overview": "A gritty chronicle of the war against Colombia's infamously violent and powerful drug cartels.",
    "posterPath": "https://image.tmdb.org/t/p/w500/rTmal9fDbwh5F0waol2hq35U4ah.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/y9ekzkPFmWSqUU3Kj0wHmYUM8qu.jpg",
    "firstAirDate": "2015-08-28",
    "year": 2015,
    "rating": 8.1,
    "seasonsCount": 3,
    "episodesCount": 30,
    "genres": [
      "Crime",
      "Drama"
    ],
    "certification": "TV-MA",
    "creator": "Chris Brancato",
    "status": "Ended",
    "network": "Netflix",
    "trailerYoutubeKey": "RNWAKZzgbp4",
    "cast": [
      {
        "id": 1253360,
        "name": "Pedro Pascal",
        "character": "Javier Peña",
        "profilePath": "https://image.tmdb.org/t/p/w185/oKcMbVn0NJTNzQt0ClKKvVXkm60.jpg"
      },
      {
        "id": 125739,
        "name": "Matias Varela",
        "character": "Jorge Salcedo",
        "profilePath": "https://image.tmdb.org/t/p/w185/byw4O8SiN14FDuPocQa4WDNzt3N.jpg"
      },
      {
        "id": 7370,
        "name": "Damián Alcázar",
        "character": "Gilberto Rodríguez Orejuela",
        "profilePath": "https://image.tmdb.org/t/p/w185/6IAlrZ2yXubmmVaRsF7fdaP3N7C.jpg"
      },
      {
        "id": 1004053,
        "name": "Francisco Denis",
        "character": "Miguel Rodríguez Orejuela",
        "profilePath": "https://image.tmdb.org/t/p/w185/kidgm7ryeUhtgBEfnXeBOVabfvy.jpg"
      },
      {
        "id": 110424,
        "name": "Alberto Ammann",
        "character": "Pacho Herrera",
        "profilePath": "https://image.tmdb.org/t/p/w185/aAKmbGgoE8YLds2sLvpezczeiMY.jpg"
      }
    ]
  },
  {
    "id": 46648,
    "title": "True Detective",
    "slug": "true-detective",
    "overview": "An American anthology police detective series utilizing multiple timelines in which investigations seem to unearth personal and professional secrets of those involved, both within or outside the law.",
    "posterPath": "https://image.tmdb.org/t/p/w500/cuV2O5ZyDLHSOWzg3nLVljp1ubw.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/v8YFr8BbU9qsO8PYIulzTeM6Qk.jpg",
    "firstAirDate": "2014-01-12",
    "year": 2014,
    "rating": 8.3,
    "seasonsCount": 5,
    "episodesCount": 30,
    "genres": [
      "Drama",
      "Mystery"
    ],
    "certification": "TV-MA",
    "creator": "Nic Pizzolatto",
    "status": "Returning Series",
    "network": "HBO",
    "trailerYoutubeKey": "fVQUcaO4AvE",
    "cast": [
      {
        "id": 1038,
        "name": "Jodie Foster",
        "character": "Liz Danvers",
        "profilePath": "https://image.tmdb.org/t/p/w185/5emVgsLFlU6SmeBIFsF2Y7aqwtG.jpg"
      },
      {
        "id": 3119545,
        "name": "Kali Reis",
        "character": "Evangeline Navarro",
        "profilePath": "https://image.tmdb.org/t/p/w185/ruLDXHnKA4aHEQCcFGDAJ7bLTdt.jpg"
      },
      {
        "id": 10981,
        "name": "Fiona Shaw",
        "character": "Rose Aguineau",
        "profilePath": "https://image.tmdb.org/t/p/w185/8X7fZybxtwh2nTvYk6kjRYo9RIY.jpg"
      },
      {
        "id": 1512452,
        "name": "Finn Bennett",
        "character": "Peter Prior",
        "profilePath": "https://image.tmdb.org/t/p/w185/p4ya77nmLlhS2cyPKUZi9zVD4Mu.jpg"
      },
      {
        "id": 3161757,
        "name": "Isabella Star LaBlanc",
        "character": "Leah Danvers",
        "profilePath": "https://image.tmdb.org/t/p/w185/zaixiRA7LYodEssWh7zIAKfNP5P.jpg"
      }
    ]
  },
  {
    "id": 76479,
    "title": "The Boys",
    "slug": "the-boys",
    "overview": "A group of vigilantes known informally as “The Boys” set out to take down corrupt superheroes with no more than blue-collar grit and a willingness to fight dirty.",
    "posterPath": "https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/bq28ajZaoMyzEIm6REelqyqtEDZ.jpg",
    "firstAirDate": "2019-07-25",
    "year": 2019,
    "rating": 8.4,
    "seasonsCount": 5,
    "episodesCount": 40,
    "genres": [
      "Sci-Fi & Fantasy",
      "Action & Adventure"
    ],
    "certification": "TV-MA",
    "creator": "Eric Kripke",
    "status": "Ended",
    "network": "Prime Video",
    "trailerYoutubeKey": "tcrNsIaQkb4",
    "cast": [
      {
        "id": 1372,
        "name": "Karl Urban",
        "character": "Billy Butcher",
        "profilePath": "https://image.tmdb.org/t/p/w185/7Y96dAfg0HcFrcLjlD5eD9N0uj4.jpg"
      },
      {
        "id": 1030513,
        "name": "Jack Quaid",
        "character": "Hugh 'Hughie' Campbell",
        "profilePath": "https://image.tmdb.org/t/p/w185/320qW5yEbxpmyxQ3evmClJbtKag.jpg"
      },
      {
        "id": 60373,
        "name": "Antony Starr",
        "character": "Homelander",
        "profilePath": "https://image.tmdb.org/t/p/w185/xx3As5SWcE8vYOKZgtjDjqmT3jc.jpg"
      },
      {
        "id": 990393,
        "name": "Erin Moriarty",
        "character": "Annie January / Starlight",
        "profilePath": "https://image.tmdb.org/t/p/w185/2tFblvjBRUYwcVT1V1i79Ppd6wG.jpg"
      },
      {
        "id": 10964,
        "name": "Laz Alonso",
        "character": "Marvin T. 'Mother's Milk' Milk / M.M.",
        "profilePath": "https://image.tmdb.org/t/p/w185/nmgOd3X2Xn3jIp9OLCRJzLExRWN.jpg"
      }
    ]
  },
  {
    "id": 106379,
    "title": "Fallout",
    "slug": "fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "posterPath": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "firstAirDate": "2024-04-10",
    "year": 2024,
    "rating": 8.1,
    "seasonsCount": 2,
    "episodesCount": 16,
    "genres": [
      "Action & Adventure",
      "Sci-Fi & Fantasy",
      "Drama"
    ],
    "certification": "TV-MA",
    "creator": "Graham Wagner",
    "status": "Returning Series",
    "network": "Prime Video",
    "trailerYoutubeKey": "3_BgWJWnUyM",
    "cast": [
      {
        "id": 989325,
        "name": "Ella Purnell",
        "character": "Lucy MacLean",
        "profilePath": "https://image.tmdb.org/t/p/w185/jqrYg35GHuMGwGqEVUthqTLQnay.jpg"
      },
      {
        "id": 1386221,
        "name": "Aaron Moten",
        "character": "Maximus",
        "profilePath": "https://image.tmdb.org/t/p/w185/h2CJjnDEy2nCbCy6dWzXLmZ4p47.jpg"
      },
      {
        "id": 57412,
        "name": "Moisés Arias",
        "character": "Norm MacLean",
        "profilePath": "https://image.tmdb.org/t/p/w185/fc7krDmEA4VkIY4KOJjpMXGdsfg.jpg"
      },
      {
        "id": 1845809,
        "name": "Frances Turner",
        "character": "Barb Howard",
        "profilePath": "https://image.tmdb.org/t/p/w185/ik2MNJFA2CzeuGtdwrpgUJaidef.jpg"
      },
      {
        "id": 6677,
        "name": "Kyle MacLachlan",
        "character": "Overseer Hank MacLean",
        "profilePath": "https://image.tmdb.org/t/p/w185/7gNyx8fYAUdOp2jpCEH3dyFbeV.jpg"
      }
    ]
  },
  {
    "id": 60622,
    "title": "Fargo",
    "slug": "fargo",
    "overview": "A close-knit anthology series dealing with stories involving malice, violence and murder based in and around Minnesota.",
    "posterPath": "https://image.tmdb.org/t/p/w500/a3VW6khsyUVKrG0GBCWFG3NzWPX.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/4jrSbRpLqpvYJtLKncaxZVC47EW.jpg",
    "firstAirDate": "2014-04-15",
    "year": 2014,
    "rating": 8.3,
    "seasonsCount": 5,
    "episodesCount": 51,
    "genres": [
      "Crime",
      "Drama"
    ],
    "certification": "TV-MA",
    "creator": "Noah Hawley",
    "status": "Ended",
    "network": "FX",
    "trailerYoutubeKey": "FXIeYKlMA_0",
    "cast": [
      {
        "id": 36594,
        "name": "Juno Temple",
        "character": "Dorothy 'Dot' Lyon",
        "profilePath": "https://image.tmdb.org/t/p/w185/n20TNExAma6q9iVcWtPRxLl7pEc.jpg"
      },
      {
        "id": 10431,
        "name": "Jennifer Jason Leigh",
        "character": "Lorraine Lyon",
        "profilePath": "https://image.tmdb.org/t/p/w185/7DbG2AO3nygHAkNC866HLPKkxv9.jpg"
      },
      {
        "id": 1541178,
        "name": "David Rysdahl",
        "character": "Wayne Lyon",
        "profilePath": "https://image.tmdb.org/t/p/w185/yYTsO3nH4ikZJ3K2XTgQASEOWiU.jpg"
      },
      {
        "id": 1467219,
        "name": "Joe Keery",
        "character": "Gator Tillman",
        "profilePath": "https://image.tmdb.org/t/p/w185/ayIAVLMfZGEGIFwAo3pPnY7p59.jpg"
      },
      {
        "id": 1181327,
        "name": "Lamorne Morris",
        "character": "North Dakota Deputy Witt Farr",
        "profilePath": "https://image.tmdb.org/t/p/w185/9qPDnMsF7JbYSSn1K9yryFBmmXl.jpg"
      }
    ]
  },
  {
    "id": 4613,
    "title": "Band of Brothers",
    "slug": "band-of-brothers",
    "overview": "Drawn from interviews with survivors of Easy Company, as well as their journals and letters, Band of Brothers chronicles the experiences of these men from paratrooper training in Georgia through the end of the war. As an elite rifle company parachuting into Normandy early on D-Day morning, participants in the Battle of the Bulge, and witness to the horrors of war, the men of Easy knew extraordinary bravery and extraordinary fear - and became the stuff of legend. Based on Stephen E. Ambrose's acclaimed book of the same name.",
    "posterPath": "https://image.tmdb.org/t/p/w500/eLdcio9HBKzsdIJGeD80oObDfkr.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/2yDV0xLyqW88dn5qE7YCRnoYmfy.jpg",
    "firstAirDate": "2001-09-09",
    "year": 2001,
    "rating": 8.6,
    "seasonsCount": 1,
    "episodesCount": 10,
    "genres": [
      "Drama",
      "War & Politics"
    ],
    "certification": "TV-MA",
    "creator": "Executive Producers",
    "status": "Ended",
    "network": "HBO",
    "trailerYoutubeKey": "KKRBAFlN5ww",
    "cast": [
      {
        "id": 52415,
        "name": "Michael Cudlitz",
        "character": "Denver (Bull) Randleman",
        "profilePath": "https://image.tmdb.org/t/p/w185/1snLOta9L2DAhmOTvNIn7OSxzQC.jpg"
      },
      {
        "id": 123532,
        "name": "Rick Gomez",
        "character": "George Luz",
        "profilePath": "https://image.tmdb.org/t/p/w185/gmVYPHJgmRVIzhaVYMns4kgBVqm.jpg"
      },
      {
        "id": 35091,
        "name": "Scott Grimes",
        "character": "Donald G. Malarkey",
        "profilePath": "https://image.tmdb.org/t/p/w185/k5OCDhwZoFuNtN0o4EDkpBXQsFp.jpg"
      },
      {
        "id": 20186,
        "name": "Damian Lewis",
        "character": "Richard D. Winters",
        "profilePath": "https://image.tmdb.org/t/p/w185/puOXtVatFnAxoOmsFO8z7KTfyJW.jpg"
      },
      {
        "id": 17402,
        "name": "Ron Livingston",
        "character": "Lewis Nixon",
        "profilePath": "https://image.tmdb.org/t/p/w185/pr5CjWnkaf5WKTIYh8wtNufjmyb.jpg"
      }
    ]
  },
  {
    "id": 1405,
    "title": "Dexter",
    "slug": "dexter",
    "overview": "Dexter Morgan, a blood spatter pattern analyst for the Miami Metro Police also leads a secret life as a serial killer, hunting down criminals who have slipped through the cracks of justice.",
    "posterPath": "https://image.tmdb.org/t/p/w500/i8ORB1biusVy703lGxUi5Rle6zA.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/nS5ZSmrX92lu1GYAlXZye1mkDfd.jpg",
    "firstAirDate": "2006-10-01",
    "year": 2006,
    "rating": 8.2,
    "seasonsCount": 8,
    "episodesCount": 96,
    "genres": [
      "Crime",
      "Drama",
      "Mystery"
    ],
    "certification": "TV-MA",
    "creator": "James Manos Jr.",
    "status": "Ended",
    "network": "Showtime",
    "trailerYoutubeKey": "YQeUmSD1c3g",
    "cast": [
      {
        "id": 53820,
        "name": "Michael C. Hall",
        "character": "Dexter Morgan",
        "profilePath": "https://image.tmdb.org/t/p/w185/7zUMGoujuev5PUwwv4Gl6ikB50k.jpg"
      },
      {
        "id": 53828,
        "name": "Jennifer Carpenter",
        "character": "Debra Morgan",
        "profilePath": "https://image.tmdb.org/t/p/w185/sQeNgRFfCjt3EHMuaJBm8jRCLgw.jpg"
      },
      {
        "id": 25879,
        "name": "Geoff Pierson",
        "character": "Tom Matthews",
        "profilePath": "https://image.tmdb.org/t/p/w185/vIhxKBwqV19CwHdPuycmkchYOba.jpg"
      },
      {
        "id": 22821,
        "name": "David Zayas",
        "character": "Angel Batista",
        "profilePath": "https://image.tmdb.org/t/p/w185/w1E8n9gl2HcZEhfBOXdVzMvIlzg.jpg"
      },
      {
        "id": 1736,
        "name": "James Remar",
        "character": "Harry Morgan",
        "profilePath": "https://image.tmdb.org/t/p/w185/ctMVpFDKKWCty60lLORf3IoJcv9.jpg"
      }
    ]
  },
  {
    "id": 44217,
    "title": "Vikings",
    "slug": "vikings",
    "overview": "The adventures of Ragnar Lothbrok, the greatest hero of his age. The series tells the sagas of Ragnar's band of Viking brothers and his family, as he rises to become King of the Viking tribes. As well as being a fearless warrior, Ragnar embodies the Norse traditions of devotion to the gods. Legend has it that he was a direct descendant of Odin, the god of war and warriors.",
    "posterPath": "https://image.tmdb.org/t/p/w500/bQLrHIRNEkE3PdIWQrZHynQZazu.jpg",
    "backdropPath": "https://image.tmdb.org/t/p/w1280/13kblIK8DnxMurcRDkeyy2sGR7v.jpg",
    "firstAirDate": "2013-03-03",
    "year": 2013,
    "rating": 8.1,
    "seasonsCount": 6,
    "episodesCount": 89,
    "genres": [
      "Action & Adventure",
      "Drama",
      "War & Politics"
    ],
    "certification": "TV-MA",
    "creator": "Michael Hirst",
    "status": "Ended",
    "network": "Prime Video",
    "trailerYoutubeKey": "7rcozIVtujw",
    "cast": [
      {
        "id": 1609347,
        "name": "Alex Høgh Andersen",
        "character": "Ivar Lothbrok / Ivar the Boneless",
        "profilePath": "https://image.tmdb.org/t/p/w185/kDO1gFqMnsV5gCQsMgEL9BZongX.jpg"
      },
      {
        "id": 1394429,
        "name": "Jordan Patrick Smith",
        "character": "Ubbe Lothbrok",
        "profilePath": "https://image.tmdb.org/t/p/w185/v9hY8mCo7Dk5AptzZbLE2F8Tzhu.jpg"
      },
      {
        "id": 1372317,
        "name": "Marco Ilsø",
        "character": "Hvitserk Lothbrok",
        "profilePath": "https://image.tmdb.org/t/p/w185/xfcrAKFHq81VVO9axg1zP8JrYCN.jpg"
      },
      {
        "id": 11263,
        "name": "Peter Franzén",
        "character": "King Harald Finehair",
        "profilePath": "https://image.tmdb.org/t/p/w185/zJ8JV2TefLQIT5DzMinl5eoK5YH.jpg"
      },
      {
        "id": 2074237,
        "name": "Georgia Hirst",
        "character": "Torvi",
        "profilePath": "https://image.tmdb.org/t/p/w185/7xHIjmpI4jWUfB1EFiTMtYzpVXM.jpg"
      }
    ]
  },
];
