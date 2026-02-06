let currentWashroom = null;

let counts = { pee:0, poo:0, wash:0 };
let washrooms = { male:0, female:0, disabled:0 };
let total = 0;

function selectWashroom(type, button) {
    currentWashroom = type;

    document.querySelectorAll('.washroom').forEach(btn => {
        btn.classList.remove('selected');
    });

    button.classList.add('selected');
}

function recordUse(type, price) {
    if (!currentWashroom) {
        alert("Please select washroom first!");
        return;
    }

    counts[type]++;
    washrooms[currentWashroom]++;
    total += price;

    updateUI();
}

function updateUI() {
    document.getElementById('pee').innerText = counts.pee;
    document.getElementById('poo').innerText = counts.poo;
    document.getElementById('wash').innerText = counts.wash;

    document.getElementById('male').innerText = washrooms.male;
    document.getElementById('female').innerText = washrooms.female;
    document.getElementById('disabled').innerText = washrooms.disabled;

    document.getElementById('total').innerText = total;
}

function closeShop() {
    if(!confirm("Reset today's data?")) return;
    resetAll();
}

function resetAll() {
    counts = { pee:0, poo:0, wash:0 };
    washrooms = { male:0, female:0, disabled:0 };
    total = 0;
    currentWashroom = null;

    document.querySelectorAll('.washroom').forEach(btn => {
        btn.classList.remove('selected');
    });

    updateUI();
}

// Auto reset at midnight
setInterval(() => {
    const now = new Date();
    if (now.getHours() === 0 && now.getMinutes() === 0 && now.getSeconds() < 2) {
        resetAll();
    }
}, 1000);
