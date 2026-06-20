const messageBienvenue = document.getElementById('bienvenue');
if (messageBienvenue) {
  messageBienvenue.textContent = "Bienvenue sur mon portfolio !";
  setTimeout(() => {
    messageBienvenue.classList.add('hidden');
  }, 3000);
}


const boutons = document.querySelectorAll('.voir-details');

boutons.forEach(bouton => {
  bouton.addEventListener('click', () => {
    const details = bouton.nextElementSibling; // l'élément juste après le bouton dans le HTML
    details.classList.toggle('hidden');
  });
});

document.getElementById('contact-form').addEventListener('submit', function(e) {
    // 1. On empêche le rechargement immédiat de la page pour faire les vérifications
    e.preventDefault();

    // Récupération des éléments du formulaire
    const nom = document.getElementById('nom').value.trim();
    const prenom = document.getElementById('prenom').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const formMessage = document.getElementById('form-message');

    // Expression régulière pour valider l'adresse e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 2. Validation : Vérification des champs obligatoires vides
    if (!nom || !prenom || !email || !subject || !message) {
        formMessage.style.color = "red";
        formMessage.innerText = "Tous les champs doivent être obligatoires.";
        return; // On arrête l'exécution si une erreur est trouvée
    }

    // 3. Validation : Vérification du format de l'e-mail
    if (!emailRegex.test(email)) {
        formMessage.style.color = "red";
        formMessage.innerText = "L'adresse e-mail doit être valide.";
        return; 
    }

    // 4. Si tout est valide -> Envoi transparent des données à Web3Forms via AJAX/Fetch
    formMessage.style.color = "orange";
    formMessage.innerText = "Envoi en cours...";

    const formData = new FormData(this);

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.status === 200) {
            // Affichage du message de confirmation requis
            formMessage.style.color = "green";
            formMessage.innerText = "Formulaire envoyé avec succès !";
            this.reset(); // Vide les champs du formulaire après succès
        } else {
            formMessage.style.color = "red";
            formMessage.innerText = "Une erreur est survenue lors de l'envoi au serveur.";
        }
    })
    .catch(error => {
        formMessage.style.color = "red";
        formMessage.innerText = "Impossible de joindre le service d'envoi.";
    });
});

