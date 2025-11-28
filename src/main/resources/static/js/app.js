document.addEventListener('DOMContentLoaded', function() {

    const dataResult = document.getElementById('data-result');
    function validateFields(){
        let completed = true;

        inputFields.forEach(field =>{
            const value = field.value.trim();
            if(value === ""){ completed = false }
        });

        return completed;
    }

    let inputFields = document.querySelectorAll('.required');
    inputFields.forEach(field => {
        field.addEventListener('input', () => {
            const value = field.value.trim();
            if (value === '') {
                field.classList.add('error');
                field.classList.remove('valid');
            } else {
                field.classList.remove('error');
                field.classList.add('valid');
            }
        });
    });
    const form = document.getElementById('form');
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const data = {
            username: document.getElementById('username').value,
            password: document.getElementById('password').value
        }

        if (validateFields()) {
            fetch("auth/login", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            }).then(response => {
                if(response.ok){
                    return response.text();
                }
            }).then(text => {
                textJSON = JSON.parse(text);
                dataResult.innerText = textJSON.username + ' ' + textJSON.password;
            }).catch(error => {
                console.error('Error:', error);
                dataResult.innerText = 'ocurrio un error al hacer la peticion';
            });
        } else {
          dataResult.innerText = 'Llene los campos correctamente';
        }
    });
});