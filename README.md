# 🤖 Bot Slack en Français

Un bot Slack intelligent et complet créé avec le framework Bolt, entièrement documenté en français.

lien boot: https://app.slack.com/client/T09RFBKT3T6/C0AF1TTKABU

## 📋 Aperçu

Ce bot Slack peut :
- ✅ Répondre automatiquement aux messages
- ✅ Gérer des commandes personnalisées (`hello`, `aide`, `heure`, `info`)
- ✅ Détecter les mentions et y répondre
- ✅ Enregistrer les événements dans les logs
- ✅ Utiliser des messages enrichis avec Block Kit

## 🚀 Démarrage Rapide

### Prérequis
- Node.js (version 14+)
- Un compte Slack avec permissions administrateur
- Un workspace Slack

### Installation

1. **Cloner ou télécharger ce projet**
```bash
cd mon-bot-slack
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**
```bash
cp .env.example .env
```
Puis modifiez le fichier `.env` avec vos vraies clés.

4. **Démarrer le bot**
```bash
npm start
```

## 📚 Documentation Complète

Consultez le fichier **`GUIDE_BOT_SLACK.md`** pour un tutoriel complet étape par étape incluant :
- Configuration détaillée de l'application Slack
- Explication de chaque permission nécessaire
- Configuration de l'API Events
- Personnalisation du bot
- Dépannage des problèmes courants

## 🎯 Commandes Disponibles

| Commande | Description |
|----------|-------------|
| `hello` | Saluer le bot et recevoir un message de bienvenue |
| `aide` | Afficher la liste complète des commandes |
| `heure` | Obtenir l'heure actuelle |
| `info` | Voir les informations sur le bot |

## 🛠️ Structure du Projet

```
mon-bot-slack/
│
├── bot.js                    # Code principal du bot
├── package.json              # Dépendances et scripts
├── .env.example              # Modèle de configuration
├── .gitignore               # Fichiers à ignorer par Git
├── README.md                # Ce fichier
└── GUIDE_BOT_SLACK.md       # Guide complet et détaillé
```

## 🔧 Scripts NPM

```bash
npm start        # Démarrer le bot
npm run dev      # Démarrer en mode développement (avec nodemon)
```

## 📖 Ressources

- [Documentation Slack API](https://api.slack.com)
- [Slack Bolt Framework](https://slack.dev/bolt-js/)
- [Guide Events API](https://api.slack.com/apis/connections/events-api)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📝 Licence

Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails.

## ⚠️ Sécurité

- Ne commitez JAMAIS le fichier `.env` dans Git
- Gardez vos tokens secrets et sécurisés
- Utilisez des variables d'environnement en production
- Activez la rotation régulière des tokens

## 🆘 Besoin d'Aide ?

Si vous rencontrez des problèmes :
1. Consultez le **GUIDE_BOT_SLACK.md** - Section Dépannage
2. Vérifiez les logs dans la console
3. Assurez-vous que toutes les permissions sont configurées
4. Vérifiez que le bot est bien invité dans le canal

---

Créé avec ❤️ en utilisant [Slack Bolt](https://slack.dev/bolt-js/)
