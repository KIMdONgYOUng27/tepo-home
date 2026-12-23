const fs = require('node:fs');
const rate = 24000;
const bank = JSON.parse(fs.readFileSync('assets/audio/sound-bank-v40.json','utf8'));
bank.version = 41;

function writeCue(name, label, duration, gain, build) {
  const frames = new Float64Array(Math.round(duration * rate));
  let seed = 17;
  function noise() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return 2 * seed / 4294967296 - 1;
  }
  function layer(start, length, sample) {
    const offset = Math.round(start * rate);
    const count = Math.min(Math.round(length * rate), frames.length - offset);
    for (let i = 0; i < count; i++) {
      const t = i / rate;
      const fade = Math.min(1, t / .003, (count - i - 1) / (rate * .008));
      frames[offset + i] += fade * sample(t, i / count);
    }
  }
  function rub(start, length, gain, lowHz, highHz, grain = 0) {
    let low = 0, high = 0;
    layer(start, length, (t, progress) => {
      const n = noise();
      low += (1 - Math.exp(-2 * Math.PI * lowHz / rate)) * (n - low);
      high += (1 - Math.exp(-2 * Math.PI * highHz / rate)) * (n - high);
      const texture = grain ? .65 + .35 * Math.sin(2 * Math.PI * (grain * t + 21 * t * t)) : 1;
      return gain * (high - low) * Math.sin(Math.PI * progress) ** .65 * texture;
    });
  }
  function ring(start, length, gain, modes, decay) {
    layer(start, length, t => gain * Math.exp(-t / decay) *
      modes.reduce((sum, hz, i) => sum + Math.sin(2 * Math.PI * hz * t) / (1 + i * .65), 0));
  }
  function sweep(start, length, gain, from, to, harmonic = .13) {
    layer(start, length, (t, u) => {
      const phase = 2 * Math.PI * (from * t + (to - from) * t * u / 2);
      return gain * (Math.sin(phase) + harmonic * Math.sin(phase * 2)) * Math.sin(Math.PI * u) ** .8;
    });
  }
  build({rub, ring, sweep});
  const wav = Buffer.alloc(44 + 2 * frames.length);
  wav.write('RIFF', 0); wav.writeUInt32LE(wav.length - 8, 4); wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(rate, 24); wav.writeUInt32LE(rate * 2, 28);
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36);
  wav.writeUInt32LE(wav.length - 44, 40);
  const peak = frames.reduce((max, x) => Math.max(max, Math.abs(x)), 0);
  for (let i = 0; i < frames.length; i++) {
    wav.writeInt16LE(Math.round(25400 * frames[i] / peak), 44 + 2 * i);
  }
  const src = 'assets/audio/sfx/' + name + '-v41.wav';
  fs.writeFileSync(src, wav);
  bank.sounds[name] = {label, src, gain, seconds: frames.length / rate, kind: 'original-synth', sources: []};
}

writeCue('card_slide', '민증 · 카드가 레더 포켓을 스치는 소리', .21, .17, ({rub,ring}) => {
  rub(0,.16,.78,840,3900,43); ring(.144,.063,.23,[1780,2710],.012);
});
writeCue('cash_rustle', '지폐 · 마른 종이가 바스락', .28, .19, ({rub}) => {
  rub(0,.085,1.0,1060,6800,57); rub(.06,.11,.65,700,5300,38); rub(.145,.115,.78,1200,7200,67);
});
writeCue('wallet_close', '지갑 · 가죽 덮개를 접어 닫기', .23, .20, ({rub,ring}) => {
  rub(0,.13,.9,90,930,47); ring(.105,.12,.65,[135,258,420],.027); rub(.104,.04,.35,140,1170);
});
writeCue('bag_close', '가방 · 지퍼를 당겨 닫기', .39, .20, ({rub,ring}) => {
  for (let i = 0; i < 19; i++) {
    const at = .018 + i * .012 + i * i * .00018;
    rub(at,.024,.61,655,3500,81);
  }
  ring(.325,.063,.52,[1470,3025],.011);
});
writeCue('door_locked', '잠긴 문 · 손잡이가 걸리고 문짝이 두 번 덜컹', .54, .30, ({rub,ring}) => {
  rub(.01,.17,.55,170,1900,38);
  ring(.072,.17,.82,[101,192,333],.05);
  ring(.252,.25,.68,[81,143,296],.065);
  rub(.26,.09,.56,130,1100,36);
});
writeCue('device_pickup', '통역기 · 전원 릴레이와 짧은 켜짐음', .34, .17, ({rub,ring,sweep}) => {
  rub(0,.045,.61,310,2430); ring(.009,.07,.53,[310,920],.018);
  sweep(.079,.082,.56,372,520,.26); sweep(.19,.12,.61,710,912);
});
writeCue('radio_send', '무전 송신 · 버튼 눌림과 송신 잡음', .19, .19, ({rub,ring,sweep}) => {
  ring(0,.045,.64,[410,1410],.009); sweep(.028,.044,.47,1370,1230,.25);
  rub(.053,.128,1.1,480,2950,68);
});
writeCue('folder_close', '컴퓨터 창 · 짧게 가라앉는 닫기음', .14, .12, ({sweep}) => {
  sweep(0,.06,.61,650,545,.25); sweep(.057,.076,.68,435,308,.20);
});
writeCue('map_select', '지도 · 핀을 꽂는 소리와 확인음', .25, .19, ({rub,ring,sweep}) => {
  ring(0,.077,.82,[172,396,1130],.019); rub(.002,.055,.54,500,4500);
  sweep(.09,.145,.51,660,684,.24);
});
fs.writeFileSync('assets/audio/sound-bank-v41.json', JSON.stringify(bank,null,2) + '\n');
