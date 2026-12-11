const own = document.getElementById('own');
const rival = document.getElementById('rival');

// 선택 목록 만들기
for (let i = 0; i < pokemonData.length; i++) {
    own.add(new Option(pokemonData[i][0], i));
    rival.add(new Option(pokemonData[i][0], i));
    if (pokemonData[i][0] === '리자몽') own.value = i;
    if (pokemonData[i][0] === '이상해꽃') rival.value = i;
}

// 이름, 타입, 이미지 표시
function showPokemon(mon, side) {
    document.getElementById(side + 'Name').textContent = mon[0];
    document.getElementById(side + 'Type').textContent = mon[1].join(' / ');
    let img = document.getElementById(side + 'Img');
    img.alt = mon[0] + ' 이미지';
    img.src = 'https://play.pokemonshowdown.com/sprites/gen5/' + mon[3] + '.png';
}

function updateSelection() {
    showPokemon(pokemonData[own.value], 'own');
    showPokemon(pokemonData[rival.value], 'rival');
    document.getElementById('verdict').textContent = '분석 대기';
    document.getElementById('speedResult').textContent = '—';
    document.getElementById('ownSpeed').textContent = '—';
    document.getElementById('rivalSpeed').textContent = '—';
    document.getElementById('ownScore').textContent = '—';
    document.getElementById('rivalScore').textContent = '—';
    document.getElementById('ownPower').textContent = '—';
    document.getElementById('rivalPower').textContent = '—';
    document.getElementById('ownDetail').textContent = '';
    document.getElementById('rivalDetail').textContent = '';
}

// 공격 타입 하나에 대한 배율 계산
function multiplier(attack, defenseTypes) {
    let value = 1;
    for (let i = 0; i < defenseTypes.length; i++) {
        let type = defenseTypes[i];
        if (chart[attack][0].includes(type)) value *= 2;
        else if (chart[attack][1].includes(type)) value *= 0.5;
        else if (chart[attack][2].includes(type)) value = 0;
    }
    return value;
}

// 공격 타입별 배율을 표시하고 가장 큰 배율 반환
function bestAttack(attacker, defender, side) {
    let best = 0;
    let text = '';
    for (let i = 0; i < attacker[1].length; i++) {
        let type = attacker[1][i];
        let value = multiplier(type, defender[1]);
        if (value > best) best = value;
        text += type + ' ' + value + '배  ';
    }
    document.getElementById(side + 'Detail').textContent = text;
    document.getElementById(side + 'Power').textContent = best + '배';
    return best;
}

// 종합 점수 계산: 실제 배율 표시는 그대로 유지
function score(attack, defense, mySpeed, enemySpeed) {
    if (attack == 4) attack = 3;
    if (defense == 4) defense = 3;
    let point = attack * 2 - defense * 2;
    if (mySpeed > enemySpeed) {
        point += attack * 2;
    }
    else if (mySpeed < enemySpeed) {
        point -= defense * 2;
    }
    return point;
}

// 양쪽의 종합 점수 비교
function analyze() {
    let a = pokemonData[own.value];
    let b = pokemonData[rival.value];
    let x = bestAttack(a, b, 'own');
    let y = bestAttack(b, a, 'rival');
    let aScore = score(x, y, a[2], b[2]);
    let bScore = score(y, x, b[2], a[2]);
    document.getElementById('ownScore').textContent = aScore + '점';
    document.getElementById('rivalScore').textContent = bScore + '점';
    let result = '종합 점수 동률';
    if (aScore > bScore) result = a[0] + ' 종합 우위';
    else if (aScore < bScore) result = b[0] + ' 종합 우위';
    document.getElementById('verdict').textContent = result;

    // 스피드 종족값 비교 결과 표시
    document.getElementById('ownSpeed').textContent = a[2];
    document.getElementById('rivalSpeed').textContent = b[2];
    let speedResult = '스피드 동률';
    if (a[2] > b[2]) speedResult = a[0] + ' 스피드 우위';
    else if (b[2] > a[2]) speedResult = b[0] + ' 스피드 우위';
    document.getElementById('speedResult').textContent = speedResult;
}

updateSelection();
analyze();
