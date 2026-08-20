const img = (path, size = 'w780') => `https://image.tmdb.org/t/p/${size}${path}`;

// Curated fallback catalog using TMDB image paths. These are only used when the
// live API is unavailable; normal browsing uses fresh TMDB responses.
const raw = [
  [550,'Fight Club','1999-10-15',8.4,'Drama','An insomniac office worker forms an underground fight club that evolves into something far more dangerous.','/2lECpi35Hnbpa4y46JX0aY3AWTy.jpg','/hZkgoQYus5vegHoetLkCJzb17zJ.jpg'],
  [603,'The Matrix','1999-03-30',8.2,'Sci-Fi','A hacker discovers that the world he knows is an elaborate simulation and joins a rebellion against its architects.','/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg','/icmmSD4vTTDKOq2vvdulafOGw93.jpg'],
  [157336,'Interstellar','2014-11-05',8.5,'Sci-Fi','Explorers travel through a wormhole in space in an attempt to ensure humanity’s survival.','/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg','/pbrkL804c8yAv3zBZR4QPEafpAR.jpg'],
  [680,'Pulp Fiction','1994-09-10',8.5,'Comedy','Four tales of crime and chance collide across Los Angeles.','/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg','/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg'],
  [13,'Forrest Gump','1994-07-06',8.5,'Drama','The presidencies of Kennedy and Johnson, the Vietnam War, Watergate and other history unfold through one man’s extraordinary life.','/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg','/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg'],
  [497,'The Green Mile','1999-12-10',8.5,'Drama','A death row guard encounters a gentle giant with a mysterious gift.','/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg','/vxJ08SvwomfKbpboCWynC3uqUg4.jpg'],
  [278,'The Shawshank Redemption','1994-09-23',8.7,'Drama','A banker is sentenced to life in prison and finds hope through an unlikely friendship.','/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg','/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg'],
  [27205,'Inception','2010-07-15',8.4,'Sci-Fi','A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.','/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg','/s3TBrRGB1iav7gFOCNx3H31MoES.jpg'],
  [155,'The Dark Knight','2008-07-16',8.5,'Action','Batman faces a criminal mastermind who plunges Gotham into anarchy.','/qJ2tW6WMUDux911r6m7haRef0WH.jpg','/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg'],
  [19995,'Avatar','2009-12-10',7.6,'Sci-Fi','A marine on an alien world becomes torn between following orders and protecting the people he has come to call home.','/kyeqWdyUXW608qlYkRqosgbbJyK.jpg','/Yc9q6QuWrMp9NU6vJS5b1Q.jpg'],
  [419430,'Get Out','2017-02-24',7.6,'Horror','A young man visits his girlfriend’s family estate and uncovers a disturbing secret.','/8WzjAhgc4HvpN3Y6LLCc6AbpIhF.jpg','/o8dPH0ZSIyyViP6rjRX1djwCUwI.jpg'],
  [570670,'The Invisible Man','2020-02-26',7.1,'Horror','A woman suspects her abusive ex has found a way to become invisible and is hunting her.','/5EufsDwXdY2CVttYOk2WtYhgKpa.jpg','/tweDJNQzBGgsWVF5MC8JhSAk07p.jpg'],
  [238,'The Godfather','1972-03-14',8.7,'Drama','The aging patriarch of an organized crime dynasty transfers control to his reluctant son.','/3bhkrj58Vtu7enYsRolD1fZdja1.jpg','/tmU7GeKVybMWFButWEGl2M4GeiP.jpg'],
  [11,'Star Wars','1977-05-25',8.2,'Sci-Fi','A farm boy joins a rebel alliance and takes his first steps into a larger universe.','/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg','/4qCqAdHcNKeAHcK8tJ8wNJZa9cx.jpg'],
  [329865,'Arrival','2016-11-10',7.6,'Sci-Fi','A linguist works with the military to communicate with alien visitors.','/5B14ls1dftgOyTSRdzV9EPCa5pR.jpg','/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg'],
  [313369,'La La Land','2016-11-29',7.9,'Romance','A jazz pianist and an aspiring actress fall in love while pursuing their dreams in Los Angeles.','/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg','/meGzYSwHzBWNQk9lYVNxdUrFqiC.jpg'],
  [603692,'John Wick: Chapter 4','2023-03-22',7.7,'Action','John Wick uncovers a path to defeating the High Table, but must face a new enemy.','/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg','/h8gHn0OzBoaefsYseUByqsmEDMY.jpg'],
  [634649,'Spider-Man: No Way Home','2021-12-15',8.0,'Action','Peter Parker seeks help after his identity is exposed, unleashing a multiverse of threats.','/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg','/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg'],
  [872585,'Oppenheimer','2023-07-19',8.1,'Drama','The story of J. Robert Oppenheimer and his role in the development of the atomic bomb.','/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg','/rLb2cwF3Pazuxaj0sRXQ037tGI1.jpg'],
  [496243,'Parasite','2019-05-30',8.5,'Drama','A struggling family slowly inserts itself into the life of a wealthy household with unexpected consequences.','/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg','/x6skktR5OS99lAX4JhmjCQYq490.jpg'],
  [597,'Titanic','1997-11-18',7.9,'Romance','Two passengers from different worlds fall in love aboard the ill-fated Titanic.','/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg','/yDI6D9q.jpg'],
  [14160,'Up','2009-05-28',8.0,'Comedy','A widowed balloon salesman fulfills a lifelong dream and discovers adventure in unexpected company.','/mFvoEwSfLqbcWwFsDjQebn9bzFe.jpg','/hGGC9gKo7CFE3fW07RA587e5kol.jpg'],
  [769,'GoodFellas','1990-09-12',8.5,'Drama','The true story of Henry Hill as he rises through a Brooklyn crime family.','/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg','/7TF4p86ZafnxFuNqWdhpHXFO244.jpg'],
  [98,'Gladiator','2000-05-04',8.2,'Action','A Roman general is forced into slavery and fights for survival as a gladiator.','/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg','/Ar7QuJ7sJEiC0oP3I8fKBKIQD9u.jpg'],
  [807,'Se7en','1995-09-22',8.4,'Horror','Two detectives hunt a serial killer whose crimes are based on the seven deadly sins.','/6yoghtyTpznpBik8EngEmJskVUO.jpg','/hh28CTWLdxTXA5yJgefZ6gUnFDo.jpg'],
  [694,'The Shining','1980-05-23',8.2,'Horror','A family becomes isolated in a remote hotel where a terrifying force begins to take hold.','/AdKA2F1SzYPhSZdEbjH1Zh75UVQ.jpg','/mmd1HnuvAzFc4iuVJcnBrhDNEKr.jpg'],
  [348,'Alien','1979-05-25',8.1,'Horror','A commercial spaceship crew answers a distress signal and encounters an unknown lifeform.','/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg','/AmR3JG1VQVxU8TfAvljUhfSFUOx.jpg'],
  [493922,'Hereditary','2018-06-07',7.3,'Horror','A family begins uncovering disturbing secrets after the death of its matriarch.','/5Bz0u7xEyOUnGi4ov3rZKqKYCuH.jpg','/gJbTXKNTL6O7r7PzF6ZRkJGBlPp.jpg'],
  [447332,'A Quiet Place','2018-04-05',7.5,'Horror','A family must live in silence while mysterious creatures hunt by sound.','/S3PKmsBviNmXDYmik7uanIqpzD.jpg','/nAU74GmpUk7t5iklEp3bufwDq4n.jpg'],
  [546554,'Knives Out','2019-11-27',7.9,'Comedy','A detective investigates a wealthy family after a famous crime novelist is found dead.','/pThyQovXQrw2m0s9x82twj48Jq4.jpg','/4HWAQu28e2yaWrtupFPGFkdNU7V.jpg'],
  [383498,'Deadpool 2','2018-05-10',7.5,'Comedy','Wisecracking mercenary Deadpool battles a powerful enemy while protecting a young mutant.','/3P52oz9HPQWxcwHOwxtyrVV1LKi.jpg','/to0spRl1CMDvyUbOnbb4fTk3VAd.jpg']
];

export const fallbackMovies = raw.map(([id,title,release_date,vote_average,genre,overview,poster_path,backdrop_path]) => ({
  id,title,release_date,vote_average,genre,overview,poster_path,backdrop_path,
  posterUrl: img(poster_path, 'w780'),
  backdropUrl: img(backdrop_path, 'w1280')
}));

export const fallbackFeatured = fallbackMovies.find(movie => movie.id === 27205) || fallbackMovies[0];
