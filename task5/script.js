const button = document.querySelector('button');
const userText = document.querySelector('#duplicateField');
const inputIn = document.querySelector ('input')


inputIn.addEventListener('keyup', function () {
      userText.textContent = inputIn.value;

            })
        
    


button.addEventListener('click', function() {
      console.log(inputIn.value)
      inputIn.value=" "
      userText.textContent = " ";
  
    })

