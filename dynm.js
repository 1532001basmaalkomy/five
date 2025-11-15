 // Counter variables
        let cupsCount = 0;
        let platesCount = 0;

        // DOM Elements
        const cupsBox = document.getElementById('cupsBox');
        const platesBox = document.getElementById('platesBox');
        const result1Box = document.getElementById('result1Box');
        const result2Box = document.getElementById('result2Box');
        const checkBtn = document.getElementById('checkBtn');
        const retryBtn = document.getElementById('retryBtn');
        const successFeedback = document.getElementById('successFeedback');
        const errorFeedback = document.getElementById('errorFeedback');

        // Click handlers for counting boxes
        cupsBox.addEventListener('click', () => {
            cupsCount = (cupsCount + 1) % 11; // 0-10
            cupsBox.textContent = cupsCount;
            result1Box.textContent = cupsCount;
        });

        platesBox.addEventListener('click', () => {
            platesCount = (platesCount + 1) % 11; // 0-10
            platesBox.textContent = platesCount;
            result2Box.textContent = platesCount;
        });

        // Check button
        checkBtn.addEventListener('click', () => {
            // Hide previous feedback
            successFeedback.classList.remove('show');
            errorFeedback.classList.remove('show');

            // Correct answer: 4 cups and 4 plates
            const correctCups = 4;
            const correctPlates = 4;

            if (cupsCount === correctCups && platesCount === correctPlates) {
                successFeedback.classList.add('show');
            } else {
                errorFeedback.classList.add('show');
            }
        });

        // Retry button
        retryBtn.addEventListener('click', () => {
            // Reset all values
            cupsCount = 0;
            platesCount = 0;

            cupsBox.textContent = '0';
            platesBox.textContent = '0';
            result1Box.textContent = '0';
            result2Box.textContent = '0';

            // Hide feedback
            successFeedback.classList.remove('show');
            errorFeedback.classList.remove('show');
        });
// *********************************************