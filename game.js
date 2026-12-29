// Game rules, shared by the browser (solo) and the server (multiplayer).
(function (root) {
  const RARITY = [
    // name, base weight, luck boost per bait level, colour
    ['Common', 600, 0, '#cfe3e8'], ['Uncommon', 250, 0.15, '#7fe08a'], ['Rare', 100, 0.35, '#6cc4ff'],
    ['Epic', 38, 0.55, '#d59bff'], ['Legendary', 10, 0.8, '#ffc44d'], ['Ancient', 4, 0.9, '#3ff0c8'],
    ['Mythic', 2, 1, '#ff6b57'], ['Secret', 0.5, 1, '#ff8ae2']];
  const FISH = [
    ['Sardine', 0, 4], ['Old Boot', 0, 1], ['Mullet', 0, 6], ['Anchovy', 0, 3], ['Tin Can', 0, 2],
    ['Herring', 0, 4], ['Goby', 0, 3], ['Pilchard', 0, 5], ['Seaweed', 0, 1], ['Old Tyre', 0, 2], ['Flathead', 0, 7],
    ['Snapper', 1, 14], ['Whiting', 1, 12], ['Salmon', 1, 18], ['Crab', 1, 20],
    ['Bream', 1, 15], ['Tailor', 1, 13], ['Trevally', 1, 22], ['Starfish', 1, 16], ['Prawn', 1, 19], ['Catfish', 1, 17],
    ['Clownfish', 2, 40], ['Pufferfish', 2, 55], ['Seahorse', 2, 65],
    ['Angelfish', 2, 45], ['Blue Tang', 2, 60], ['Jellyfish', 2, 50], ['Sea Turtle', 2, 75], ['Lionfish', 2, 70], ['Squid', 2, 48],
    ['Swordfish', 3, 160], ['Manta Ray', 3, 200], ['Anglerfish', 3, 240],
    ['Barramundi', 3, 170], ['Moray Eel', 3, 190], ['Lobster', 3, 230], ['Tuna', 3, 210], ['Octopus', 3, 250],
    ['Golden Marlin', 4, 750], ['Ghost Shark', 4, 900],
    ['Hammerhead', 4, 800], ['Great White', 4, 1000], ['Sunfish', 4, 850], ['Narwhal', 4, 950],
    ['Coelacanth', 5, 1800], ['Armoured Fish', 5, 2200],
    ['Megalodon', 5, 2500], ['Oarfish', 5, 2000], ['Fossil Fish', 5, 1900], ['Sea Dragon', 5, 2400],
    ['Kraken Pup', 6, 4000], ['Rainbow Koi', 6, 4500],
    ['Lava Eel', 6, 4200], ['Crystal Fish', 6, 4800], ['Moonfish', 6, 4600], ['Phantom Ray', 6, 5000],
    ['Founder Flounder', 7, 15000], ['Golden Kraken', 7, 18000], ['Galaxy Whale', 7, 25000], ['Neptune Carp', 7, 20000]];
  const UPGRADES = {
    rod: { name: 'Faster rod', help: 'Shorter wait for a bite', base: 50, max: 8 },
    bait: { name: 'Lucky bait', help: 'Better odds of rare fish', base: 80, max: 10 },
    net: { name: 'Big net', help: '+25% coins per catch', base: 120, max: 10 }
  };
  const cost = (p, k) => Math.round(UPGRADES[k].base * Math.pow(1.9, p[k]));
  const fresh = () => ({ coins: 0, rod: 0, bait: 0, net: 0, caught: {} });
  const weights = p => RARITY.map(r => r[1] * (1 + r[2] * p.bait * 0.3));
  function roll(p, rnd = Math.random) {
    const w = weights(p);
    let n = rnd() * w.reduce((a, b) => a + b), tier = 0;
    while (tier < w.length - 1 && n >= w[tier]) n -= w[tier++];
    const pool = FISH.filter(f => f[1] === tier);
    return pool[Math.floor(rnd() * pool.length)];
  }
  const biteMs = (p, rnd = Math.random) => Math.round((1500 + rnd() * 2500) * Math.pow(0.86, p.rod));
  function land(p, fish) {
    const coins = Math.round(fish[2] * (1 + p.net * 0.25));
    p.coins += coins;
    p.caught[fish[0]] = (p.caught[fish[0]] || 0) + 1;
    return { fish: fish[0], tier: fish[1], coins };
  }
  function buy(p, k) {
    if (!Object.prototype.hasOwnProperty.call(UPGRADES, k)) return false;
    if (p[k] >= UPGRADES[k].max || p.coins < cost(p, k)) return false;
    p.coins -= cost(p, k); p[k]++; return true;
  }
  const api = { RARITY, FISH, UPGRADES, cost, fresh, weights, roll, biteMs, land, buy,
    SERVERS: ['Coral Reef', 'Kelp Forest', 'Deep Trench'] };
  if (typeof module === 'object') module.exports = api; else root.Game = api;
})(this);
