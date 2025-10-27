const SpaceFacts = document.querySelector('#AboutSpace');



SpaceFacts.addEventListener('click', function(event) {
    const userText = prompt('О какой планете хотите узнать ?');
    const userTextField = document.querySelector('#AboutSpace');
    userTextField.textContent = "Факты о планете " + userText;
    event.preventDefault();

    })

