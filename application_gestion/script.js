const API_URL = 'https://servicesweb-projet-integrateur.onrender.com/api/users';

async function creerCompte() {
    const nom = document.getElementById('reg-nom').value;
    const courriel = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-pass').value;

    const data = { nom, courriel, password };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const resData = await response.json();
        afficherResultat('reg-result', response.ok, resData);
    } catch (err) {
        afficherResultat('reg-result', false, { message: "Erreur de connexion au serveur." });
    }
}

async function getCle() {
    const courriel = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-pass').value;
    const regenere = document.getElementById('auth-regen').checked;

    const data = { courriel, password, regenere };

    try {
        const response = await fetch(`${API_URL}/cle`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const resData = await response.json();
        afficherResultat('auth-result', response.ok, resData);
    } catch (err) {
        afficherResultat('auth-result', false, { message: "Erreur de connexion au serveur." });
    }
}

function togglePass(inputId) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}

function afficherResultat(elemId, isOk, data) {
    const div = document.getElementById(elemId);
    div.style.display = 'block';
    div.style.borderColor = isOk ? "black" : "red";
    div.style.color = isOk ? "black" : "red";
    
    if (isOk) {
        div.innerText = `Clé API : ${data.cle_api}`;
    } else {
        div.innerText = `Erreur : ${data.message}`;
    }
}