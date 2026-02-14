# 🔧 Guide de Dépannage - Bot Slack

Ce guide vous aide à résoudre les problèmes courants lors de la création et de l'utilisation de votre bot Slack.

---

## 🚨 Problèmes Courants et Solutions

### ❌ Problème 1 : Le bot ne démarre pas

**Symptômes :**
```
❌ ERREUR : Les variables d'environnement SLACK_BOT_TOKEN et SLACK_SIGNING_SECRET doivent être définies
```

**Solutions :**

1. **Vérifiez que le fichier .env existe**
   ```bash
   ls -la .env
   ```
   Si le fichier n'existe pas, créez-le :
   ```bash
   cp .env.example .env
   ```

2. **Vérifiez le contenu du fichier .env**
   - Ouvrez le fichier `.env`
   - Assurez-vous qu'il contient bien :
     ```env
     SLACK_BOT_TOKEN=xoxb-...
     SLACK_SIGNING_SECRET=...
     ```
   - Les valeurs ne doivent PAS être entre guillemets
   - Il ne doit PAS y avoir d'espaces autour du signe `=`

3. **Obtenez les bonnes clés**
   - **Bot Token** : https://api.slack.com/apps → Votre App → OAuth & Permissions → "Bot User OAuth Token"
   - **Signing Secret** : https://api.slack.com/apps → Votre App → Basic Information → "Signing Secret"

---

### ❌ Problème 2 : Erreur "Module not found"

**Symptômes :**
```
Error: Cannot find module '@slack/bolt'
```

**Solution :**
```bash
# Supprimer node_modules et package-lock.json
rm -rf node_modules package-lock.json

# Réinstaller les dépendances
npm install
```

---

### ❌ Problème 3 : Le bot ne répond pas aux messages

**Symptômes :**
- Le bot est en ligne
- Vous envoyez un message
- Rien ne se passe

**Solutions :**

1. **Vérifiez que le bot est invité dans le canal**
   ```
   /invite @NomDeVotreBot
   ```

2. **Vérifiez les permissions**
   - Allez sur https://api.slack.com/apps
   - Sélectionnez votre app
   - "OAuth & Permissions" → "Bot Token Scopes"
   - Assurez-vous d'avoir :
     - ✅ `chat:write`
     - ✅ `channels:history`
     - ✅ `app_mentions:read`
     - ✅ `channels:read`

3. **Réinstallez l'application**
   - "OAuth & Permissions" → "Reinstall App"
   - Mettez à jour le nouveau token dans `.env`

4. **Vérifiez les logs**
   - Regardez la console où tourne le bot
   - Vous devriez voir : `📨 Message reçu:`
   - Si vous ne voyez rien, le problème vient de l'API Events

---

### ❌ Problème 4 : L'URL Events n'est pas vérifiée

**Symptômes :**
```
❌ Your URL didn't respond with the expected challenge parameter
```

**Solutions :**

1. **Assurez-vous que le bot est lancé AVANT de configurer l'URL**
   ```bash
   # D'abord, lancez le bot
   npm start
   
   # Ensuite, dans un autre terminal, lancez ngrok
   ngrok http 3000
   ```

2. **Vérifiez l'URL exacte**
   - L'URL doit être : `https://VOTRE-URL-NGROK.ngrok.io/slack/events`
   - ⚠️ N'oubliez pas le `/slack/events` à la fin
   - ⚠️ Utilisez HTTPS, pas HTTP

3. **Vérifiez que ngrok fonctionne**
   - Visitez l'URL ngrok dans votre navigateur
   - Vous devriez voir : "Cannot GET /"
   - C'est normal ! Ça signifie que ngrok fonctionne

4. **Vérifiez le Signing Secret**
   - Dans `.env`, assurez-vous que le `SLACK_SIGNING_SECRET` est correct

---

### ❌ Problème 5 : Le bot répond en double

**Symptômes :**
- Chaque message reçoit deux réponses identiques

**Solutions :**

1. **Vérifiez que vous n'avez pas lancé le bot deux fois**
   ```bash
   # Voir tous les processus node
   ps aux | grep node
   
   # Tuer les processus en double
   kill -9 PID_DU_PROCESSUS
   ```

2. **Vérifiez les Event Subscriptions**
   - "Event Subscriptions" → "Subscribe to bot events"
   - Assurez-vous de n'avoir qu'une seule fois chaque événement
   - Supprimez les doublons si nécessaire

---

### ❌ Problème 6 : "Error: An API error occurred: invalid_auth"

**Symptômes :**
```
Error: An API error occurred: invalid_auth
```

**Solutions :**

1. **Vérifiez le format du token**
   - Le Bot Token doit commencer par `xoxb-`
   - Si ce n'est pas le cas, vous avez copié le mauvais token

2. **Régénérez le token**
   - "OAuth & Permissions" → "Reinstall App"
   - Copiez le nouveau token dans `.env`
   - Redémarrez le bot

3. **Vérifiez qu'il n'y a pas d'espaces**
   ```env
   # ❌ INCORRECT
   SLACK_BOT_TOKEN = xoxb-...
   
   # ✅ CORRECT
   SLACK_BOT_TOKEN=xoxb-...
   ```

---

### ❌ Problème 7 : Ngrok se déconnecte

**Symptômes :**
- Le bot fonctionnait
- Soudain, il ne répond plus
- Dans ngrok : "Session Expired"

**Solutions :**

1. **Ngrok gratuit expire après quelques heures**
   - Relancez ngrok : `ngrok http 3000`
   - Vous obtiendrez une nouvelle URL
   - Mettez à jour l'URL dans "Event Subscriptions"

2. **Solution permanente pour le développement**
   - Utilisez ngrok payant (URL fixe)
   - OU déployez votre bot sur un serveur (voir section Déploiement)

---

### ❌ Problème 8 : "Error: port 3000 already in use"

**Symptômes :**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solutions :**

1. **Trouvez et arrêtez le processus utilisant le port 3000**
   
   **Sur Mac/Linux :**
   ```bash
   # Trouver le PID
   lsof -i :3000
   
   # Arrêter le processus
   kill -9 PID
   ```
   
   **Sur Windows :**
   ```cmd
   # Trouver le PID
   netstat -ano | findstr :3000
   
   # Arrêter le processus
   taskkill /PID NUMERO_PID /F
   ```

2. **Changez le port**
   - Dans `.env`, modifiez :
     ```env
     PORT=3001
     ```
   - N'oubliez pas de redémarrer ngrok avec le nouveau port :
     ```bash
     ngrok http 3001
     ```

---

### ❌ Problème 9 : Le bot ne voit pas les mentions

**Symptômes :**
- Vous tapez `@MonBot hello`
- Le bot ne répond pas

**Solutions :**

1. **Vérifiez la permission `app_mentions:read`**
   - "OAuth & Permissions" → "Bot Token Scopes"
   - Ajoutez `app_mentions:read` si manquant

2. **Vérifiez les Event Subscriptions**
   - "Event Subscriptions" → "Subscribe to bot events"
   - Assurez-vous d'avoir `app_mention`

3. **Réinstallez le bot**
   - "OAuth & Permissions" → "Reinstall App"
   - Mettez à jour le token dans `.env`

---

### ❌ Problème 10 : Les commandes ne fonctionnent pas

**Symptômes :**
- Vous tapez `hello` ou `aide`
- Le bot ne répond pas spécifiquement à cette commande

**Solutions :**

1. **Vérifiez la syntaxe dans bot.js**
   - Les commandes sont sensibles à la casse par défaut
   - Utilisez des expressions régulières pour plus de flexibilité :
     ```javascript
     // ❌ Exact match
     app.message('hello', ...)
     
     // ✅ Insensible à la casse
     app.message(/hello/i, ...)
     ```

2. **Vérifiez que le bot reçoit bien les messages**
   - Regardez les logs : vous devriez voir `📨 Message reçu:`
   - Si non, c'est un problème d'Events API (voir Problème 3)

3. **Testez le message exact**
   - Tapez exactement `hello` (en minuscules)
   - Pas de ponctuation, pas d'espaces supplémentaires

---

## 📝 Checklist de Dépannage Générale

Quand quelque chose ne fonctionne pas, suivez cette checklist :

- [ ] Le bot est-il lancé ? (`npm start` dans le terminal)
- [ ] Y a-t-il des erreurs dans la console ?
- [ ] Le fichier `.env` existe-t-il et contient-il les bonnes valeurs ?
- [ ] Le bot est-il invité dans le canal ? (`/invite @MonBot`)
- [ ] Les permissions sont-elles correctes dans Slack ?
- [ ] L'URL Events est-elle configurée et vérifiée ?
- [ ] Ngrok est-il lancé et l'URL est-elle à jour ?
- [ ] Les événements sont-ils bien souscrits dans "Event Subscriptions" ?
- [ ] Le token commence-t-il par `xoxb-` ?

---

## 🔍 Déboguer avec les Logs

Pour mieux comprendre ce qui se passe, ajoutez des logs dans votre code :

```javascript
// Dans bot.js, ajoutez des console.log
app.message(async ({ message, say }) => {
  console.log('=== DÉBUT DU TRAITEMENT ===');
  console.log('Message reçu:', message);
  console.log('Utilisateur:', message.user);
  console.log('Texte:', message.text);
  console.log('Canal:', message.channel);
  
  try {
    await say('Réponse du bot');
    console.log('✅ Réponse envoyée avec succès');
  } catch (error) {
    console.error('❌ Erreur lors de l\'envoi:', error);
  }
  
  console.log('=== FIN DU TRAITEMENT ===');
});
```

---

## 🆘 Obtenir de l'Aide

Si aucune solution ci-dessus ne fonctionne :

1. **Vérifiez la documentation officielle**
   - https://slack.dev/bolt-js/
   - https://api.slack.com/docs

2. **Consultez les forums**
   - Stack Overflow : `[slack-api]` tag
   - Slack Community : https://slackcommunity.com/

3. **Examinez les logs détaillés**
   - Activez le mode debug :
     ```javascript
     const app = new App({
       // ...
       logLevel: 'debug'
     });
     ```

4. **Testez avec un projet minimal**
   - Créez un nouveau bot simple
   - Copiez juste l'exemple de base
   - Si ça fonctionne, le problème vient de votre code

---

## ✅ Conseils pour Éviter les Problèmes

1. **Toujours commencer simple**
   - Testez d'abord avec le code minimal
   - Ajoutez des fonctionnalités une par une

2. **Utilisez Git**
   - Commitez après chaque fonctionnalité qui marche
   - Vous pourrez revenir en arrière si besoin

3. **Documentez vos modifications**
   - Notez ce que vous changez
   - Ça aide pour déboguer plus tard

4. **Testez sur un workspace de développement**
   - Ne testez jamais directement sur votre workspace de production

5. **Gardez vos dépendances à jour**
   ```bash
   npm update
   ```

