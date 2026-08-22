// Quick integration test script — run with: node test-endpoints.js
import dotenv from 'dotenv';
dotenv.config();

const BASE = 'http://localhost:3000/api';

const test = async (label, url) => {
  try {
    const res = await fetch(url);
    const json = await res.json();
    const ok = json.success ? '✅ PASS' : '❌ FAIL';
    console.log(`\n${ok}  ${label}`);
    console.log('   Status:', res.status);
    if (json.data) {
      const preview = JSON.stringify(json.data).slice(0, 150);
      console.log('   Data:', preview + (preview.length >= 150 ? '...' : ''));
    } else {
      console.log('   Message:', json.message);
    }
  } catch (e) {
    console.log(`\n❌ ERROR  ${label}: ${e.message}`);
  }
};

console.log('=== GlobeTrotter API Integration Tests ===\n');

await test('GET /cities/search?q=Paris', `${BASE}/cities/search?q=Paris`);
await test('GET /cities/search (no q) — expect 400', `${BASE}/cities/search`);
await test('GET /cities/1 (with coords + map)', `${BASE}/cities/1`);
await test('GET /cities/1/weather', `${BASE}/cities/1/weather`);
await test('GET /currency/rates?base=USD&quotes=INR,EUR,GBP', `${BASE}/currency/rates?base=USD&quotes=INR,EUR,GBP`);
await test('GET /currency/rates (no quotes) — expect 400', `${BASE}/currency/rates?base=USD`);
