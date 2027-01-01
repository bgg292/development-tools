document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('tool-in');
    const output = document.getElementById('tool-out');
    const runButton = document.getElementById('tool-run');
    const copyButton = document.getElementById('tool-copy');

    function renderLocalStorage() {
        const items = Object.keys(localStorage).map(key => {
            return {
                key: key,
                value: localStorage.getItem(key),
                actions: ['Edit', 'Delete']
            };
        });

        let tableHTML = '<table><thead><tr><th>Key</th><th>Value</th><th>Actions</th></tr></thead><tbody>';
        items.forEach(item => {
            tableHTML += `<tr>
                <td>${item.key}</td>
                <td>${item.value}</td>
                <td>
                    <button class="edit" data-key="${item.key}">Edit</button>
                    <button class="delete" data-key="${item.key}">Delete</button>
                </td>
            </tr>`;
        });
        tableHTML += '</tbody></table>';
        output.innerHTML = tableHTML;
    }

    function handleRun() {
        const inputText = input.value.trim();
        if (inputText) {
            const [key, value] = inputText.split('=').map(item => item.trim());
            if (key && value !== undefined) {
                localStorage.setItem(key, value);
                renderLocalStorage();
                input.value = '';
            }
        }
    }

    function handleCopy() {
        const textToCopy = output.innerText;
        navigator.clipboard.writeText(textToCopy).then(() => {
            alert('Copied to clipboard!');
        });
    }

    output.addEventListener('click', (event) => {
        const target = event.target;
        const key = target.getAttribute('data-key');

        if (target.classList.contains('edit')) {
            const newValue = prompt('Edit value:', localStorage.getItem(key));
            if (newValue !== null) {
                localStorage.setItem(key, newValue);
                renderLocalStorage();
            }
        } else if (target.classList.contains('delete')) {
            if (confirm(`Are you sure you want to delete "${key}"?`)) {
                localStorage.removeItem(key);
                renderLocalStorage();
            }
        }
    });

    runButton.addEventListener('click', handleRun);
    copyButton.addEventListener('click', handleCopy);

    renderLocalStorage();
});