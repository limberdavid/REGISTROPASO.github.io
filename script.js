const panels = document.querySelectorAll('.step-panel');
const steps = document.querySelectorAll('.step');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const submitBtn = document.getElementById('submit');
const modal = document.getElementById('modal');
const summary = document.getElementById('summary');

let current = 0;
let interests = [];

function showStep(i) {
    panels.forEach(p => p.classList.remove('active'));
    steps.forEach(s => s.classList.remove('active'));

    panels[i].classList.add('active');
    steps[i].classList.add('active');

    prevBtn.style.display = i === 0 ? 'none' : 'block';
    nextBtn.style.display = i === panels.length - 1 ? 'none' : 'block';
    submitBtn.style.display = i === panels.length - 1 ? 'block' : 'none';
}

nextBtn.onclick = () => {
    if (current < panels.length - 1) current++;
    if (current === 3) buildSummary();
    showStep(current);
};

prevBtn.onclick = () => {
    if (current > 0) current--;
    showStep(current);
};

document.querySelectorAll('.chips button').forEach(btn => {
    btn.onclick = () => {
        btn.classList.toggle('active');
        const val = btn.dataset.value;
        interests.includes(val)
            ? interests = interests.filter(i => i !== val)
            : interests.push(val);
    };
});

function buildSummary() {
    summary.innerHTML = `
        <p><b>Nombre:</b> ${firstName.value} ${lastName.value}</p>
        <p><b>Email:</b> ${email.value}</p>
        <p><b>País:</b> ${country.value}</p>
        <p><b>Intereses:</b> ${interests.join(', ')}</p>
    `;
}

document.getElementById('wizardForm').onsubmit = e => {
    e.preventDefault();
    if (!terms.checked) return alert('Acepta los términos');
    modal.classList.add('active');
};

showStep(current);
console.log('🚀 LIMBER Wizard cargado');
