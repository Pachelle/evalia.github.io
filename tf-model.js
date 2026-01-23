// tf-model.js
// Ce fichier est un squelette pour charger ou créer un modèle TensorFlow.js

// Assurez-vous d'inclure TensorFlow.js dans votre HTML
// <script src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.10.0/dist/tf.min.js"></script>

async function initModel() {
  // Créer un modèle simple séquentiel
  const model = tf.sequential();

  // Ajouter une couche dense (exemple)
  model.add(tf.layers.dense({ inputShape: [10], units: 16, activation: 'relu' }));
  model.add(tf.layers.dense({ units: 8, activation: 'relu' }));
  model.add(tf.layers.dense({ units: 1, activation: 'sigmoid' }));

  // Compiler le modèle
  model.compile({ optimizer: 'adam', loss: 'binaryCrossentropy', metrics: ['accuracy'] });

  console.log('Modèle TensorFlow.js initialisé !');
  return model;
}

// Exemple d'utilisation : prédire une valeur
async function testPrediction() {
  const model = await initModel();

  // Création de données aléatoires (10 features)
  const input = tf.randomNormal([1, 10]);

  // Faire une prédiction
  const output = model.predict(input);
  output.print();
}

// Appel de test
testPrediction();
