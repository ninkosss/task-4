document.getElementById('checkBtn').addEventListener('click', () => {
    const phrase1 = document
        .getElementById('phrase1')
        .value.trim()
        .toLowerCase();

    const phrase2 = document
        .getElementById('phrase2')
        .value.trim()
        .toLowerCase();

    const words1 = phrase1.replace(/[.,!?]/g, '').split(/\s+/);
    const words2 = phrase2.replace(/[.,!?]/g, '').split(/\s+/);

    const set1 = new Set(words1);
    const set2 = new Set(words2);

    const commonWords = [...set1].filter((word) =>
        set2.has(word)
    );

    const result = document.getElementById('result');

    if (commonWords.length > 0) {
        result.textContent = 'Спільні слова: ' + commonWords.join(', ');
    } else {
        result.textContent = 'Немає спільних слів.';
    }
});
