const fontSelect = document.getElementById('font-select');
const blogEl = document.getElementById('blog');

const savedFont = localStorage.getItem('blogFont');
if (savedFont && savedFont !== 'opendyslexic') {
    blogEl.classList.add(`font-${savedFont}`);
}
fontSelect.value = savedFont || 'opendyslexic';

fontSelect.onchange = () => {
    const value = fontSelect.value;
    blogEl.classList.remove('font-atkinson', 'font-monospace');
    if (value !== 'opendyslexic') {
        blogEl.classList.add(`font-${value}`);
    }
    localStorage.setItem('blogFont', value);
};
