import callOfDutyArt from '../COD.png';
import apexArt from '../Apex.png';
import fortniteArt from '../Fortnite.jpg';
import counterStrikeArt from '../CS2.jpg';
import leagueOfLegendsArt from '../LeagueofLegends.jpg';
import dota2Art from '../Dota2.jpg';
import rocketLeagueArt from '../RocketLeague.webp';
import fc26Art from '../FC26.jpg';

export const productArt = {
  1: { image: 'https://static.cdnlogo.com/logos/v/33/valorant.png', code: 'VAL / 01', badge: 'POPULAR' },
  2: { image: callOfDutyArt, code: 'COD / 02', badge: 'HOT' },
  3: { image: apexArt, code: 'APX / 03', badge: 'CURRENT PACK' },
  4: { image: 'https://static.cdnlogo.com/logos/r/38/rainbow-six-siege.svg', code: 'R6S / 04', badge: 'STANDARD' },
  5: { image: fortniteArt, code: 'FNT / 05', badge: 'FEATURED' },
  6: { image: 'https://static.cdnlogo.com/logos/o/60/overwatch.svg', code: 'OW2 / 06', badge: 'STANDARD' },
  7: { image: counterStrikeArt, code: 'CS2 / 07', badge: 'NO DEDICATED CURRENCY' },
  8: { image: leagueOfLegendsArt, code: 'LOL / 08', badge: 'RP' },
  9: { image: dota2Art, code: 'DOTA / 09', badge: 'NO BUYABLE SHARDS' },
  10: { image: rocketLeagueArt, code: 'RL / 10', badge: 'CREDITS' },
  11: { image: fc26Art, code: 'FC26 / 11', badge: 'FC POINTS' },
};

// Starter packages for the homepage and the offline marketplace preview.
export const starterProducts = [
  { id: 1, game: 'Valorant', name: '2,050 Valorant Points', category: 'FPS', price: 5490 },
  { id: 2, game: 'Call of Duty', name: '2,400 COD Points', category: 'FPS', price: 5650 },
  { id: 3, game: 'Apex Legends', name: '2,250 Apex Coins', category: 'FPS', price: 5250 },
  { id: 4, game: 'Rainbow Six Siege', name: '2,670 R6 Credits', category: 'FPS', price: 6190 },
  { id: 5, game: 'Fortnite', name: '2,800 V-Bucks', category: 'FPS', price: 6450 },
  { id: 6, game: 'Overwatch 2', name: '2,200 Overwatch Coins', category: 'FPS', price: 5590 },
  { id: 7, game: 'Counter-Strike 2', name: 'Steam Wallet Credit', category: 'FPS', price: 5000 },
  { id: 8, game: 'League of Legends', name: '2,800 RP', category: 'MOBA', price: 6250 },
  { id: 9, game: 'Dota 2', name: 'Dota Plus - 1 Month', category: 'MOBA', price: 1150 },
  { id: 10, game: 'Rocket League', name: '3,000 Credits', category: 'Sports', price: 6950 },
  { id: 11, game: 'EA SPORTS FC 26', name: '2,800 FC Points', category: 'Sports', price: 7250 },
];
