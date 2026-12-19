// Prints a reel config as JSON: node --experimental-strip-types scripts/dump-config.mjs matte-yukon
const name = process.argv[2];
const mod = await import(`../src/reels/${name}.ts`);
const cfg = Object.values(mod)[0];
process.stdout.write(JSON.stringify(cfg));
