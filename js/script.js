const keys = ["myAdc", "mySup", "enemyAdc", "enemySup"];
const selects = keys.map((key) => document.getElementById(key));
const list = document.getElementById("list");
const count = document.getElementById("count");

// data.js에 있는 챔피언 이름으로 선택 목록 만들기
keys.forEach((key, i) => {
  const names = [...new Set(matchups.map((m) => m[key]))].sort();
  selects[i].add(new Option("전체", ""));
  names.forEach((name) => selects[i].add(new Option(name, name)));
  selects[i].addEventListener("change", render);
});

document.getElementById("reset").addEventListener("click", () => {
  selects.forEach((select) => (select.value = ""));
  render();
});

function addText(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.appendChild(element);
}

function render() {
  const result = matchups.filter((m) =>
    keys.every((key, i) => selects[i].value === "" || m[key] === selects[i].value)
  );

  count.textContent = result.length ? `${result.length}개의 상성` : "아직 기록한 상성이 없어요.";
  list.innerHTML = "";

  result.forEach((m) => {
    const card = document.createElement("article");
    card.className = "card";
    addText(card, "h2", `${m.myAdc} + ${m.mySup}  vs  ${m.enemyAdc} + ${m.enemySup}`);
    addText(card, "p", `난이도: ${m.difficulty}`);
    addText(card, "p", m.memo);
    list.appendChild(card);
  });
}

render();