const prompt = require('prompt-sync')();

// ===============================================================================
// 📝 Mini-Projet JavaScript Console : To-Do List
// ===============================================================================

function menu() {
    console.log(`=== To-Do List ===
1. Afficher les tâches 
2. Ajouter une tâche 
3. Rechercher une tâche 
4. Modifier une tâche 
5. Supprimer une tâche 
6. Marquer une tâche comme terminée 
7. Afficher tâches terminées / en attente 
0. Quitter`);
    let n = prompt("Entrez un choix : ");
    return n;
}

let todoList = [
  { id: 1, description: "Apprendre JavaScript", isDone: false },
  { id: 2, description: "object JavaScript", isDone: true },
  { id: 3, description: "functions JavaScript", isDone: true } 



];

function afficherTaches() {
    if (todoList.length === 0) {
        console.log("Aucune tâche dans la liste");
    } else {
        todoList.forEach((tache, index) => {
            console.log(`${index + 1} - ${tache.description} (${tache.isDone ? 'Terminée' : 'En attente'})`);
        });
    }
}

// FUNCTION AJOUTER TACHE
function AjouterTache() {
    let description = prompt("Entrez description of the tache : ");
    let tache = {
        id: todoList.length + 1,
        description: description,
        completed: false
    };
    todoList.push(tache);
    console.log('Tache Add succss');
    console.log(todoList);
}

// FUNCTION RECHERCHER TACHE
function RechercherTache() {
    let searchTache = prompt('Entre tache of search : ');
    let resultat = todoList.filter(tache => tache.description.includes(searchTache));
    if (resultat.length === 0) {
        console.log('Aucune tache');
    } else {
        resultat.forEach((tache, index) => {
            console.log(`${index + 1} - ${tache.description} (${tache.isDone ? 'Terminée' : 'En attente'})`);
        });
    }
}

// FUNCTION mODIFFIER TACHE
function ModifierTache() {
    let id = parseInt(prompt('Entre id  tâche of update : '));
    let tache = todoList.find(t => t.id === id);
    if (tache) {
        let newDescription = prompt('Entrez la nouvelle description : ');
        tache.description = newDescription;
        console.log('Tâche modifiée avec succès');
        console.log(todoList);
       
    } else {
        console.log('Tache non trouvee');
    }
}

// FUNCTION SUPPRIMER TACHE
function SupprimerTache() {
    let id = parseInt(prompt('Entrez id  tache of delete : '));
    let tache = todoList.find(t => t.id === id);
    if (tache) {
        todoList = todoList.filter(t => t.id !== id);
        console.log('Tache delete success');
        console.log(todoList);
    } else {
        console.log('Tache not found');
    }
}

// FUNCTION  MARQUER TACHE  
function MarquerTache() {
    let id = parseInt(prompt('Entre id tache of marquer : '));
    let tache = todoList.find(t => t.id === id);
    if (tache) {
        tache.isDone = !tache.isDone;
        console.log('Tache updated succes');
        console.log(todoList);
    } else {
        console.log('Tache non found');
    }
}

// 7. Afficher uniquement les tâches terminées / en attente (Bonus)

function afficherTachesParStatut() {
    let status = prompt('Entrez le statut à afficher (terminee / enattente) : ').toLowerCase();

    if (status !== 'terminee' && status !== 'enattente') {
        console.log('Statut not found required entre "terminee" ou "enattente".');
        return;
    }

    let isCompleted = status === 'terminee';
    let resultat = todoList.filter(tache => tache.isDone === isCompleted);

    if (resultat.length === 0) {
        console.log('Aucune tâche trouvée pour ce statut.');
    } else {
        console.log(`\n=== Tâches ${isCompleted ? 'terminées' : 'en attente'} ===`);
        resultat.forEach((tache, index) => {
            console.log(`${index + 1} - ${tache.description} (${tache.isDone ? 'Terminee' : 'En attente'})`);
        });
    }
}


let choix;
do {
    choix = menu();
    switch (choix) {
        case '1':
            afficherTaches();
            break;
        case '2':
            AjouterTache();
            break;
        case '3':
            RechercherTache();
            break;
        case '4':
            ModifierTache();
            break;
        case '5':
            SupprimerTache();
            break;
        case '6':
            MarquerTache();
            break;
        case '7':
            afficherTachesParStatut();
            break;
        case '0':
            console.log("Au revoir !");
            break;
        default:
            console.log('Choix invalide, veuillez réessayer.');
    }
} while (choix !== "0");
