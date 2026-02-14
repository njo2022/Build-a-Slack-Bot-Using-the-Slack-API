# 🚀 DÉMARRAGE RAPIDE - Bot Slack

## Installation en 5 minutes

### Étape 1️⃣ : Créer l'application Slack (5 minutes)

1. Allez sur https://api.slack.com/apps
2. Cliquez sur "Create New App" → "From scratch"
3. Nommez votre bot et sélectionnez votre workspace
4. Cliquez sur "Create App"

### Étape 2️⃣ : Configurer les permissions (2 minutes)

1. Menu latéral → "OAuth & Permissions"
2. Sous "Bot Token Scopes", ajoutez :
   - `chat:write`
   - `channels:history`
   - `app_mentions:read`
   - `channels:read`
3. Cliquez sur "Install to Workspace"
4. **COPIEZ** le "Bot User OAuth Token" (commence par `xoxb-`)

### Étape 3️⃣ : Obtenir le Signing Secret (1 minute)

1. Menu latéral → "Basic Information"
2. Sous "App Credentials", trouvez "Signing Secret"
3. Cliquez sur "Show" et **COPIEZ** la valeur

### Étape 4️⃣ : Configurer le projet (2 minutes)

Dans votre terminal :

```bash
# Installer les dépendances
npm install

# Créer le fichier de configuration
cp .env.example .env
```

Ouvrez le fichier `.env` et ajoutez vos clés :

```env
SLACK_BOT_TOKEN=xoxb-VOTRE-TOKEN-ICI
SLACK_SIGNING_SECRET=VOTRE-SECRET-ICI
PORT=3000
```

### Étape 5️⃣ : Démarrer le bot (1 minute)

```bash
npm start
```

Vous devriez voir :
```
⚡️ Bot Slack démarré avec succès !
📡 Serveur en écoute sur le port 3000
```

### Étape 6️⃣ : Exposer le serveur local (2 minutes)

**Avec ngrok :**

```bash
# Télécharger ngrok : https://ngrok.com/download
ngrok http 3000
```

Copiez l'URL HTTPS (exemple : `https://abc123.ngrok.io`)

### Étape 7️⃣ : Configurer l'URL Events (2 minutes)

1. Retournez sur https://api.slack.com/apps
2. Menu latéral → "Event Subscriptions"
3. Activez "Enable Events"
4. Request URL : `https://VOTRE-URL-NGROK.ngrok.io/slack/events`
5. Attendez la vérification ✅
6. Sous "Subscribe to bot events", ajoutez :
   - `message.channels`
   - `app_mention`
7. Cliquez sur "Save Changes"

### Étape 8️⃣ : Tester le bot (1 minute)

1. Dans Slack, allez dans un canal de test
2. Tapez : `/invite @VotreBot`
3. Écrivez : `hello`
4. Le bot devrait répondre ! 🎉

---

## ✅ Liste de vérification

- [ ] Application Slack créée
- [ ] Permissions configurées (4 scopes)
- [ ] Bot installé dans le workspace
- [ ] Tokens copiés dans le fichier .env
- [ ] `npm install` exécuté
- [ ] Bot démarré avec `npm start`
- [ ] Ngrok lancé et URL HTTPS obtenue
- [ ] URL Events configurée et vérifiée
- [ ] Bot invité dans un canal
- [ ] Test de la commande `hello` réussi

---

## 🆘 Problèmes courants

**Le bot ne répond pas**
→ Vérifiez que le bot est invité dans le canal avec `/invite @VotreBot`

**Erreur d'authentification**
→ Vérifiez que le token commence bien par `xoxb-`

**URL Events non vérifiée**
→ Assurez-vous que le bot est lancé AVANT de configurer l'URL

---

## 📚 Prochaines étapes

Une fois que tout fonctionne :
1. Consultez **GUIDE_BOT_SLACK.md** pour les détails complets
2. Personnalisez le bot dans **bot.js**
3. Ajoutez vos propres commandes
4. Déployez en production !

