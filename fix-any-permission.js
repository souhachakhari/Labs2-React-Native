const { Client, Databases, Permission, Role } = require('node-appwrite');

const PROJECT_ID = '6914940f00154b09b387';
const DATABASE_ID = '6914942600382f67d545';
const COLLECTION_ID = '69149441000aed8f7c84';
const COLLECTION_NAME = 'notes';  // Nom exact de ta collection (vérifie dashboard)

const client = new Client()
  .setEndpoint('https://cloud.appwrite.io/v1')
  .setProject(PROJECT_ID)
  .setKey('standard_c0b93cb6c8b658c29ee7cb9255de5d207c1c1a05a88cb7aeef9b265e1b0d3f9f12cd64b4ea6a9158d63c600ed4930c35e45a944697dece1819be10857dcf06191b39900ca575e9084ee77850ba91c400a6499a93259711aa5699eb423cad50a709d6e6bc9886ba7dd7d3977cae91fafddf085672e133e49b5a63abbea28d7a5a');  // Ta clé API

const databases = new Databases(client);

async function addAnyPermissions() {
  try {
    console.log('IDs utilisés :', { DATABASE_ID, COLLECTION_ID, COLLECTION_NAME });
    await databases.updateCollection(
      DATABASE_ID,
      COLLECTION_ID,
      COLLECTION_NAME,  // Nom de la collection (requis)
      [
        Permission.read(Role.any()),      // Lecture publique (any)
        Permission.create(Role.any()),    // Création publique (any)
        Permission.update(Role.any()),    // Mise à jour publique (any)
        Permission.delete(Role.any()),    // Suppression publique (any)
      ],
      true  // documentSecurity : true
    );
    console.log(' Permissions "any" ajoutées !');
  } catch (error) {
    console.error(' Erreur complète :', error.message, error.code);
    if (error.code === 400) console.log('Vérifie nom collection ou documentSecurity.');
    if (error.code === 401) console.log('Vérifie clé API.');
  }
}

addAnyPermissions();