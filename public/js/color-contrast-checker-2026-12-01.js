document.addEventListener('DOMContentLoaded', function() {
    const inputArea = document.getElementById('tool-in');
    const runButton = document.getElementById('tool-run');
    const copyButton = document.getElementById('tool-copy');
    const outputDisplay = document.getElementById('tool-out');

    function calculateContrast(color1, color2) {
        const luminance = (color) => {
            const rgb = parseInt(color.slice(1), 16);
            const r = (rgb >> 16) & 0xff;
            const g = (rgb >>  8) & 0xff;
            const b = (rgb >>  0) & 0xff;

            const a = [r, g, b].map(c => {
                c /= 255;
                return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
            });
            return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
        };

        const lum1 = luminance(color1);
        const lum2 = luminance(color2);
        const ratio = lum1 > lum2 ? (lum1 + 0.05) / (lum2 + 0.05) : (lum2 + 0.05) / (lum1 + 0.05);
        return ratio.toFixed(2);
    }

    function updateOutput() {
        const colors = inputArea.value.split(',');
        if (colors.length === 2) {
            const contrastRatio = calculateContrast(colors[0].trim(), colors[1].trim());
            const result = `Contrast Ratio: ${contrastRatio}:1 (${contrastRatio >= 4.5 ? 'Pass' : 'Fail'})`;
            outputDisplay.textContent = result;
        } else {
            outputDisplay.textContent = 'Please enter two colors in hex format, separated by a comma.';
        }
    }

    function copyToClipboard() {
        const text = outputDisplay.textContent;
        navigator.clipboard.writeText(text).then(() => {
            alert('Copied to clipboard: ' + text);
        });
    }

    runButton.addEventListener('click', updateOutput);
    copyButton.addEventListener('click', copyToClipboard);
});