document.addEventListener('DOMContentLoaded', () => {
    // This function handles the form submission for the volunteer form.
    const volunteerForm = document.getElementById('volunteer-form');

    if (volunteerForm) {
        volunteerForm.addEventListener('submit', (event) => {
            // Prevent the default form submission which reloads the page.
            event.preventDefault();

            // Get the form data from the input fields
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                interest: document.getElementById('interest').value,
                submissionDate: new Date().toLocaleString() // Add a timestamp for the submission
            };

            // Convert the form data object to a JSON string
            const jsonData = JSON.stringify(formData, null, 2);

            // Create a Blob from the JSON data
            const blob = new Blob([jsonData], { type: 'application/json' });

            // Create a temporary URL for the Blob
            const url = URL.createObjectURL(blob);

            // Create a temporary anchor element to trigger the download
            const a = document.createElement('a');
            a.href = url;
            a.download = 'volunteer_data.json';
            
            // Append the anchor to the body, click it, and then remove it
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);

            // Revoke the temporary URL to free up memory
            URL.revokeObjectURL(url);

            // Create a simple pop-up or message box to confirm submission
            // DO NOT use alert(), as it can be blocked by browsers.
            const message = "Thank you for your interest! Your information has been saved to a file named 'volunteer_data.json' and is now downloading.";
            
            const messageBox = document.createElement('div');
            messageBox.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background-color: white;
                padding: 30px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
                text-align: center;
                z-index: 1000;
                max-width: 80%;
                font-family: 'Poppins', sans-serif;
                line-height: 1.6;
            `;
            messageBox.innerHTML = `
                <p>${message}</p>
                <button style="
                    margin-top: 20px;
                    padding: 10px 20px;
                    background-color: #D35400; /* Matching primary color */
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                " onclick="this.parentElement.remove()">Close</button>
            `;
            document.body.appendChild(messageBox);
            
            // Clear the form after a successful "submission"
            volunteerForm.reset();
        });
    }
});
