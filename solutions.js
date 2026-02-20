const round2 = (num) => Number(num.toFixed(2));

// Task 1

const totalsByArtist = listeningData.reduce((acc, song) => {
    acc[song.artist] = (acc[song.artist] || 0 ) + song.streams;
    return acc;
    
}, {});

const task1Result = Object.entries(totalsByArtist).map(([artist, totalStreams]) => {
    let tier;
    if(totalStreams >= 10000000){
        tier = "Plantinum"
    } else if (totalStreams >= 5000000){
        tier = "Gold"
    } else{
        tier = "Silver"
    }

   return { artist, totalStreams, tier};


});
document.getElementById("task1Answer").innerHTML = JSON.stringify(task1Result, null, 2);


// Task 2
const genreTotals = listeningData.reduce((acc, song) => {
  const g = song.genre;

  if (!acc[g]) {
    acc[g] = { totalStreams: 0, totalRating: 0, count: 0 };
  }

  acc[g].totalStreams += song.streams;
  acc[g].totalRating += song.rating;
  acc[g].count += 1;

  return acc;
}, {});

const task2Result = Object.entries(genreTotals).reduce((out, [genre, stats]) => {
  const avgStreams = stats.totalStreams / stats.count;
  const avgRating = stats.totalRating / stats.count;
  const engagementScore = round2((avgStreams / 1000000) * avgRating);

  out[genre] = {
    avgStreams: Math.round(avgStreams),
    avgRating: round2(avgRating),
    songCount: stats.count,
    engagementScore
  };

  return out;
}, {});

document.getElementById("task2Answer").innerHTML = JSON.stringify(task2Result, null, 2);
// Task 3

function calculateScore(song) {
  return (song.streams / 1000) + (song.rating * 500);
}

let bestStart = 0;
let bestScore = -Infinity;

for (let i = 0; i <= listeningData.length - 4; i++) {

  const currentWindow = listeningData.slice(i, i + 4);

  const totalScore = currentWindow.reduce(function(sum, song) {
    return sum + calculateScore(song);
  }, 0);

  if (totalScore > bestScore) {
    bestScore = totalScore;
    bestStart = i;
  }
}

const bestSongs = listeningData.slice(bestStart, bestStart + 4);

const task3Result = {
  startIndex: bestStart,
  endIndex: bestStart + 3,
  songs: bestSongs.map(function(song) {
    return song.title;
  }),
  totalScore: bestScore
};

document.getElementById("task3Answer").innerHTML =
JSON.stringify(task3Result, null, 2);

// Task 4
const artistData = listeningData.reduce(function(acc, song) {

  if (acc[song.artist] == null) {
    acc[song.artist] = {
      genres: {},
      stats: {}
    };
  }

  // track genre
  acc[song.artist].genres[song.genre] = true;

  if (acc[song.artist].stats[song.genre] == null) {
    acc[song.artist].stats[song.genre] = {
      totalStreams: 0,
      count: 0
    };
  }

  acc[song.artist].stats[song.genre].totalStreams += song.streams;
  acc[song.artist].stats[song.genre].count += 1;

  return acc;
}, {});


const task4Result = Object.entries(artistData)
  .map(function(entry) {

    const artist = entry[0];
    const data = entry[1];

    const genresArray = Object.keys(data.genres);
    const genreCount = genresArray.length;

    let bestGenre = null;
    let bestAvg = -Infinity;

    genresArray.reduce(function(dummy, genre) {

      const stats = data.stats[genre];
      const average = stats.totalStreams / stats.count;

      if (average > bestAvg) {
        bestAvg = average;
        bestGenre = genre;
      }

      return 0;

    }, 0);

    return {
      artist: artist,
      genres: genresArray,
      genreCount: genreCount,
      bestGenre: bestGenre,
      bestGenreAvgStreams: bestAvg
    };

  })
  .filter(function(item) {
    return item.genreCount >= 3;
  });

document.getElementById("task4Answer").innerHTML =
JSON.stringify(task4Result, null, 2);


// Task 5
const filteredSongs = listeningData.filter(function(song) {

  const ratingCheck = song.rating >= 4.3;
  const streamCheck = song.streams >= 2000000;
  const durationCheck = song.duration >= 180 && song.duration <= 240;

  return ratingCheck && streamCheck && durationCheck;

});

const songsWithScore = filteredSongs.map(function(song) {

  const score = (song.rating * 2) + (song.streams / 500000);

  return {
    title: song.title,
    artist: song.artist,
    qualityScore: score
  };

});

songsWithScore.sort(function(a, b) {
  return b.qualityScore - a.qualityScore;
});

const task5Result = songsWithScore.slice(0, 10);

document.getElementById("task5Answer").innerHTML =
JSON.stringify(task5Result, null, 2);