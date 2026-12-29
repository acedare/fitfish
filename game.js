// Game rules, shared by the browser (solo) and the server (multiplayer).
(function (root) {
  const RARITY = [
    // name, base weight, luck boost per bait level, colour
    ['Common', 600, 0, '#cfe3e8'], ['Uncommon', 250, 0.15, '#7fe08a'], ['Rare', 100, 0.35, '#6cc4ff'],
    ['Epic', 38, 0.55, '#d59bff'], ['Legendary', 10, 0.8, '#ffc44d'], ['Ancient', 4, 0.9, '#3ff0c8'],
    ['Mythic', 2, 1, '#ff6b57'], ['Secret', 0.5, 1, '#ff8ae2']];
  const FISH = [
    ['Sardine', 0, 4], ['Old Boot', 0, 1], ['Mullet', 0, 6], ['Anchovy', 0, 3], ['Tin Can', 0, 2],
    ['Snapper', 1, 14], ['Whiting', 1, 12], ['Salmon', 1, 18], ['Crab', 1, 20],
    ['Clownfish', 2, 40], ['Pufferfish', 2, 55], ['Seahorse', 2, 65],
    ['Swordfish', 3, 160], ['Manta Ray', 3, 200], ['Anglerfish', 3, 240],
    ['Golden Marlin', 4, 750], ['Ghost Shark', 4, 900],
    ['Coelacanth', 5, 1800], ['Armoured Fish', 5, 2200],
    ['Kraken Pup', 6, 4000], ['Rainbow Koi', 6, 4500],
    ['Founder Flounder', 7, 15000]];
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
