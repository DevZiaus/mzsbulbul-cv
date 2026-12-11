const root = document.documentElement;
const toggle = document.getElementById('theme');

const label = () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const text = `Switch to ${next} mode`;
    toggle.setAttribute('aria-label', text);
    toggle.title = text;
};

label();

toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
        localStorage.setItem('theme', next);
    } catch {}
    label();
});

document.getElementById('y').textContent = new Date().getFullYear();
