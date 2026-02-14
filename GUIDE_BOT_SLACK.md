# Guide Complet : Créer un Bot Slack avec Node.js

## 📋 Vue d'ensemble du projet

Ce guide vous accompagne dans la création d'un bot Slack capable de :
- Répondre aux messages dans un canal Slack
- Reconnaître et traiter des commandes personnalisées
- Enregistrer les événements de messages

---

## 🎯 Objectifs

✅ Répondre automatiquement aux messages  
✅ Gérer des commandes comme `/hello`  
✅ Utiliser l'API Events de Slack pour surveiller les messages  

---

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir :
- Un compte Slack avec les permissions d'administrateur de workspace
- Node.js installé (version 14 ou supérieure)
- Un éditeur de code (VS Code, Sublime Text, etc.)
- Accès à un terminal/ligne de commande

---

## 🚀 Étape 1 : Créer et configurer l'application Slack

### 1.1 Créer une nouvelle application

1. Rendez-vous sur https://api.slack.com/apps
2. Cliquez sur **"Create New App"** (Créer une nouvelle application)
3. Choisissez **"From scratch"** (À partir de zéro)
4. Donnez un nom à votre bot (par exemple : "MonBotSlack")
5. Sélectionnez le workspace où installer le bot
6. Cliquez sur **"Create App"** (Créer l'application)

### 1.2 Configurer les permissions (OAuth & Permissions)

1. Dans le menu latéral, cliquez sur **"OAuth & Permissions"**
2. Descendez jusqu'à **"Scopes"** → **"Bot Token Scopes"**
3. Ajoutez les permissions suivantes :
   - `chat:write` - Permet au bot d'envoyer des messages
   - `channels:history` - Permet de lire l'historique des messages publics
   - `app_mentions:read` - Permet de détecter quand le bot est mentionné
   - `channels:read` - Permet de voir les informations sur les canaux

### 1.3 Activer l'API Events

1. Dans le menu latéral, cliquez sur **"Event Subscriptions"**
2. Activez **"Enable Events"** (Activer les événements)
3. Pour l'instant, laissez l'URL de requête vide (nous y reviendrons après avoir lancé le serveur)
4. Descendez jusqu'à **"Subscribe to bot events"**
5. Ajoutez les événements suivants :
   - `message.channels` - Détecte les messages dans les canaux publics
   - `app_mention` - Détecte quand le bot est mentionné
6. Cliquez sur **"Save Changes"** (Enregistrer les modifications)

### 1.4 Installer l'application dans votre workspace

1. Retournez sur **"OAuth & Permissions"**
2. Cliquez sur **"Install to Workspace"** (Installer dans le workspace)
3. Autorisez les permissions demandées
4. **IMPORTANT** : Copiez le **"Bot User OAuth Token"** (commence par `xoxb-`)
   - Gardez ce token en sécurité, vous en aurez besoin pour le code

### 1.5 Obtenir le Signing Secret

1. Dans le menu latéral, cliquez sur **"Basic Information"**
2. Sous **"App Credentials"**, trouvez le **"Signing Secret"**
3. Cliquez sur **"Show"** et copiez cette valeur
4. Gardez-la également en sécurité

---

## 🛠️ Étape 2 : Construire le bot avec Node.js

### 2.1 Installer Node.js

Si Node.js n'est pas encore installé :
1. Téléchargez-le depuis https://nodejs.org
2. Installez la version LTS (Long Term Support)
3. Vérifiez l'installation :
```bash
node --version
npm --version
```

### 2.2 Initialiser le projet

Créez un nouveau dossier pour votre projet et initialisez-le :

```bash
mkdir mon-bot-slack
cd mon-bot-slack
npm init -y
```

### 2.3 Installer les dépendances

Installez le framework Bolt pour Slack :

```bash
npm install @slack/bolt dotenv
```

**Explication des packages :**
- `@slack/bolt` : Framework officiel de Slack pour créer des bots
- `dotenv` : Pour gérer les variables d'environnement de manière sécurisée

### 2.4 Configurer les variables d'environnement

Créez un fichier `.env` à la racine de votre projet (utilisez le fichier `.env.example` fourni) :

```env
SLACK_BOT_TOKEN=xoxb-votre-token-ici
SLACK_SIGNING_SECRET=votre-signing-secret-ici
SLACK_APP_TOKEN=xapp-votre-app-token-ici
PORT=3000
```

**⚠️ IMPORTANT** : Ajoutez `.env` à votre fichier `.gitignore` pour ne jamais commiter vos secrets !

### 2.5 Créer le fichier .gitignore

Créez un fichier `.gitignore` :

```
node_modules/
.env
.DS_Store
*.log
```

### 2.6 Utiliser le code du bot

Utilisez le fichier `bot.js` fourni qui contient toute la logique du bot.

### 2.7 Démarrer le bot

Lancez le bot avec la commande :

```bash
node bot.js
```

Vous devriez voir dans la console :
```
⚡️ Bot Slack démarré sur le port 3000
```

---

## 🔧 Étape 3 : Configurer l'URL de l'API Events

### 3.1 Exposer votre serveur local (pour le développement)

Pour que Slack puisse envoyer des événements à votre bot en développement local, vous devez exposer votre serveur. Utilisez **ngrok** :

1. Téléchargez ngrok : https://ngrok.com/download
2. Lancez ngrok pour exposer le port 3000 :
```bash
ngrok http 3000
```
3. Copiez l'URL HTTPS fournie (par exemple : `https://abc123.ngrok.io`)

### 3.2 Configurer l'URL dans Slack

1. Retournez sur https://api.slack.com/apps et sélectionnez votre application
2. Allez dans **"Event Subscriptions"**
3. Dans **"Request URL"**, collez votre URL ngrok suivie de `/slack/events` :
   ```
   https://abc123.ngrok.io/slack/events
   ```
4. Slack va vérifier l'URL (vous devriez voir "Verified ✓")
5. Cliquez sur **"Save Changes"**

---

## 🎮 Étape 4 : Tester votre bot

### 4.1 Inviter le bot dans un canal

1. Dans Slack, allez dans un canal de test
2. Tapez `/invite @NomDeVotreBot`
3. Le bot devrait maintenant être présent dans le canal

### 4.2 Tester les fonctionnalités

**Test 1 : Message de bienvenue**
- Tapez n'importe quel message dans le canal
- Le bot devrait répondre avec un message de bienvenue

**Test 2 : Commande hello**
- Tapez : `@VotreBot hello`
- Le bot devrait répondre : "Bonjour ! 👋 Comment puis-je vous aider ?"

**Test 3 : Mention du bot**
- Mentionnez le bot dans un message : `@VotreBot comment ça va ?`
- Le bot devrait répondre personnellement

---

## 🎨 Étape 5 : Personnaliser votre bot

### Ajouter de nouvelles commandes

Dans `bot.js`, ajoutez de nouvelles fonctions :

```javascript
// Commande pour obtenir l'heure
app.message('heure', async ({ message, say }) => {
  const maintenant = new Date().toLocaleTimeString('fr-FR');
  await say(`Il est actuellement ${maintenant} ⏰`);
});

// Commande pour un fait amusant
app.message('fait amusant', async ({ message, say }) => {
  const faits = [
    "Les bots Slack peuvent traiter des milliers de messages par seconde !",
    "Le premier message Slack a été envoyé le 12 février 2014.",
    "Slack signifie 'Searchable Log of All Conversation and Knowledge'."
  ];
  const faitAleatoire = faits[Math.floor(Math.random() * faits.length)];
  await say(faitAleatoire);
});
```

### Améliorer les réponses

Utilisez des blocs pour des messages plus riches :

```javascript
await say({
  blocks: [
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: "*Bienvenue !* :wave:\n\nJe suis votre assistant Slack."
      }
    },
    {
      type: "divider"
    },
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: "Voici ce que je peux faire :\n• Répondre à vos questions\n• Vous aider avec des commandes\n• Et bien plus !"
      }
    }
  ]
});
```

---

## 📚 Ressources supplémentaires

- **Documentation API Slack** : https://api.slack.com
- **Bolt pour JavaScript** : https://slack.dev/bolt-js/tutorial/getting-started
- **Guide de l'API Events** : https://api.slack.com/apis/connections/events-api
- **Block Kit Builder** (pour créer des messages riches) : https://app.slack.com/block-kit-builder

---

## ❓ Dépannage

### Le bot ne répond pas
- Vérifiez que le bot est bien invité dans le canal
- Vérifiez que l'URL Events est correctement configurée et vérifiée
- Regardez les logs dans la console pour voir les erreurs

### Erreur d'authentification
- Vérifiez que votre SLACK_BOT_TOKEN commence par `xoxb-`
- Vérifiez que les permissions sont bien configurées
- Réinstallez l'application dans le workspace si nécessaire

### Ngrok se déconnecte
- Ngrok gratuit ferme la connexion après quelques heures
- Relancez ngrok et mettez à jour l'URL dans les Event Subscriptions

---

## 🎉 Félicitations !

Vous avez créé votre premier bot Slack ! Vous pouvez maintenant :
- Ajouter plus de commandes
- Intégrer des API externes
- Créer des workflows automatisés
- Déployer votre bot en production

Bon développement ! 🚀
