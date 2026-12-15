let form = document.querySelector('#tournament-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let team = document.querySelector('#team-name');
let code = document.querySelector('#app-code');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = '';
    return true;
}

function validateUsername() {
    let val = username.value.trim();
    if (val.length < 3) {
        return showError(username, '#username-error', "Введіть мінімум 3 символи");
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    let val = email.value.trim();
    if (val === '' || !val.includes('@') || !val.includes('.')) {
        return showError(email, '#email-error', 'Введіть правильну пошту');
    }
    return showSuccess(email, '#email-error');
}

function validateTeam() {
    let val = team.value.trim();
    if (val.length < 3) {
        return showError(team, '#team-error', "Введіть назву команди");
    }
    return showSuccess(team, '#team-error');
}
let expectedCode = 'BG02';

function validateCode() {
    let val = code.value.trim().toUpperCase();
    if (val !== expectedCode) {
        return showError(code, '#code-error', `Невірний код заявки. Треба ${expectedCode}`);
    }
    return showSuccess(code, '#code-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', "Погодьтесь з умовами");
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    result.textContent = '';

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let teamOK = validateTeam();
    let codeOK = validateCode();
    let termsOK = validateTerms();

    if (nameOK && emailOK && teamOK && codeOK && termsOK) {
        result.textContent = `Заявку оформлено! Гравець: ${username.value.trim()}, команда: ${team.value.trim()} (НМТ).`;
    } else {
        form.querySelector('.invalid').focus();
    }
});

username.addEventListener('input', function() {
    result.textContent = '';
    validateUsername();
});

email.addEventListener('input', function() {
    result.textContent = '';
    validateEmail();
});

team.addEventListener('input', function() {
    result.textContent = '';
    validateTeam();
});

code.addEventListener('input', function() {
    result.textContent = '';
    validateCode();
});

terms.addEventListener('change', function() {
    result.textContent = '';
    validateTerms();
});