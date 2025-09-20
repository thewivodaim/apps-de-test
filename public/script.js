document.addEventListener('DOMContentLoaded', () => {
    fetch('data/emotions.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            const container = document.getElementById('emotions-container');
            const list = createEmotionList(data);
            container.appendChild(list);
        })
        .catch(error => {
            console.error('There has been a problem with your fetch operation:', error);
            const container = document.getElementById('emotions-container');
            container.textContent = 'Failed to load emotions data. Please check the console for more details.';
        });
});

function createEmotionList(emotions) {
    const ul = document.createElement('ul');
    emotions.forEach(emotion => {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = emotion.name;
        span.style.backgroundColor = emotion.color;
        li.appendChild(span);

        if (emotion.children && emotion.children.length > 0) {
            const childrenUlist = createEmotionList(emotion.children);
            li.appendChild(childrenUlist);
        }
        ul.appendChild(li);
    });
    return ul;
}
