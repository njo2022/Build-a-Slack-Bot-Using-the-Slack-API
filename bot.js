/**
 * BOT SLACK - Code Principal
 * Ce fichier contient toute la logique du bot Slack
 */

// Importer les modules nécessaires
const { App } = require('@slack/bolt');
require('dotenv').config();

// Vérifier que les variables d'environnement sont définies
if (!process.env.SLACK_BOT_TOKEN || !process.env.SLACK_SIGNING_SECRET) {
  console.error('❌ ERREUR : Les variables d\'environnement SLACK_BOT_TOKEN et SLACK_SIGNING_SECRET doivent être définies dans le fichier .env');
  process.exit(1);
}

// Initialiser l'application Slack avec les tokens
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: false, // Mode Socket désactivé (utilise HTTP)
  port: process.env.PORT || 80
});

// ============================================
// GESTIONNAIRES D'ÉVÉNEMENTS
// ============================================

/**
 * Écouter tous les messages dans les canaux
 * Le bot réagit à chaque message posté
 */
app.message(async ({ message, say, client }) => {
  try {
    // Ignorer les messages du bot lui-même pour éviter les boucles infinies
    if (message.subtype === 'bot_message') {
      return;
    }

    console.log('📨 Message reçu:', {
      utilisateur: message.user,
      texte: message.text,
      canal: message.channel,
      timestamp: message.ts
    });

    // Répondre avec un message de bienvenue
    await say({
      text: `Bonjour ! J'ai bien reçu votre message : "${message.text}" 👍`,
      thread_ts: message.ts // Répondre dans un thread
    });

  } catch (error) {
    console.error('❌ Erreur lors du traitement du message:', error);
  }
});

/**
 * Répondre à la commande "hello"
 * L'utilisateur peut taper "hello" ou mentionner le bot avec "hello"
 */
app.message('hello', async ({ message, say }) => {
  try {
    console.log('👋 Commande "hello" détectée');
    
    await say({
      text: `Bonjour <@${message.user}> ! 👋 Comment puis-je vous aider aujourd'hui ?`,
      blocks: [
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `*Bonjour <@${message.user}> !* 👋`
          }
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: "Comment puis-je vous aider aujourd'hui ? Voici quelques commandes :\n• `hello` - Me saluer\n• `aide` - Voir les commandes disponibles\n• `heure` - Obtenir l'heure actuelle"
          }
        }
      ]
    });
  } catch (error) {
    console.error('❌ Erreur lors de la commande hello:', error);
  }
});

/**
 * Commande d'aide
 * Affiche toutes les commandes disponibles
 */
app.message('aide', async ({ message, say }) => {
  try {
    console.log('❓ Commande "aide" demandée');
    
    await say({
      blocks: [
        {
          type: "header",
          text: {
            type: "plain_text",
            text: "📖 Commandes Disponibles",
            emoji: true
          }
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: "*Voici ce que je peux faire pour vous :*"
          }
        },
        {
          type: "divider"
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: "• *hello* - Me saluer et recevoir un message de bienvenue\n• *aide* - Afficher cette liste de commandes\n• *heure* - Obtenir l'heure actuelle\n• *info* - Obtenir des informations sur ce bot"
          }
        },
        {
          type: "context",
          elements: [
            {
              type: "mrkdwn",
              text: "_Tapez simplement une commande dans le canal où je suis présent_"
            }
          ]
        }
      ]
    });
  } catch (error) {
    console.error('❌ Erreur lors de la commande aide:', error);
  }
});

/**
 * Commande pour obtenir l'heure actuelle
 */
app.message('heure', async ({ message, say }) => {
  try {
    console.log('🕐 Commande "heure" demandée');
    
    const maintenant = new Date();
    const heureFormatee = maintenant.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'Europe/Paris'
    });
    const dateFormatee = maintenant.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'Europe/Paris'
    });

    await say({
      blocks: [
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `🕐 *Heure actuelle*\n\n*${heureFormatee}*\n${dateFormatee}`
          }
        }
      ]
    });
  } catch (error) {
    console.error('❌ Erreur lors de la commande heure:', error);
  }
});

/**
 * Commande d'information sur le bot
 */
app.message('info', async ({ message, say }) => {
  try {
    console.log('ℹ️ Commande "info" demandée');
    
    await say({
      blocks: [
        {
          type: "header",
          text: {
            type: "plain_text",
            text: "🤖 À propos de ce bot",
            emoji: true
          }
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: "*Bot Slack Intelligent*\n\nJe suis un bot Slack créé avec le framework Bolt. Je peux :\n• Répondre à vos messages\n• Exécuter des commandes\n• Vous aider au quotidien"
          }
        },
        {
          type: "section",
          fields: [
            {
              type: "mrkdwn",
              text: "*Version:*\n1.0.0"
            },
            {
              type: "mrkdwn",
              text: "*Langage:*\nJavaScript (Node.js)"
            },
            {
              type: "mrkdwn",
              text: "*Framework:*\nSlack Bolt"
            },
            {
              type: "mrkdwn",
              text: "*Statut:*\n✅ Actif"
            }
          ]
        },
        {
          type: "context",
          elements: [
            {
              type: "mrkdwn",
              text: "💡 _Tapez `aide` pour voir toutes les commandes disponibles_"
            }
          ]
        }
      ]
    });
  } catch (error) {
    console.error('❌ Erreur lors de la commande info:', error);
  }
});

/**
 * Détecter quand le bot est mentionné
 * Exemple : @MonBot comment ça va ?
 */
app.event('app_mention', async ({ event, say, client }) => {
  try {
    console.log('🔔 Le bot a été mentionné par:', event.user);
    
    // Extraire le texte sans la mention du bot
    const texte = event.text.replace(/<@[A-Z0-9]+>/g, '').trim();
    
    await say({
      text: `Merci de m'avoir mentionné, <@${event.user}> ! 😊`,
      blocks: [
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `Merci de m'avoir mentionné, <@${event.user}> ! 😊`
          }
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: texte ? `Vous avez dit : "_${texte}_"` : "Comment puis-je vous aider ?"
          }
        },
        {
          type: "context",
          elements: [
            {
              type: "mrkdwn",
              text: "💬 _Tapez `aide` pour voir ce que je peux faire_"
            }
          ]
        }
      ]
    });
  } catch (error) {
    console.error('❌ Erreur lors du traitement de la mention:', error);
  }
});

/**
 * Répondre aux réactions sur les messages
 */
app.event('reaction_added', async ({ event, client }) => {
  try {
    console.log('👍 Réaction ajoutée:', {
      reaction: event.reaction,
      utilisateur: event.user,
      message: event.item.ts
    });
    
    // Vous pouvez ajouter une logique personnalisée ici
    // Par exemple, réagir à certaines émojis spécifiques
    
  } catch (error) {
    console.error('❌ Erreur lors du traitement de la réaction:', error);
  }
});

// ============================================
// GESTIONNAIRE D'ERREURS GLOBAL
// ============================================

app.error(async (error) => {
  console.error('❌ Erreur globale:', error);
});

// ============================================
// DÉMARRAGE DU BOT
// ============================================

(async () => {
  try {
    // Démarrer l'application
    await app.start();
    
    console.log('⚡️ Bot Slack démarré avec succès !');
    console.log(`📡 Serveur en écoute sur le port ${process.env.PORT || 80}`);
    console.log('🤖 Le bot est maintenant opérationnel et attend les événements...');
    console.log('');
    console.log('💡 Conseils :');
    console.log('   - Invitez le bot dans un canal avec : /invite @MonBot');
    console.log('   - Testez avec la commande : hello');
    console.log('   - Tapez "aide" pour voir toutes les commandes');
    console.log('');
    console.log('📝 Logs des événements :');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
  } catch (error) {
    console.error('❌ Erreur lors du démarrage du bot:', error);
    process.exit(1);
  }
})();

// ============================================
// GESTION DE L'ARRÊT GRACIEUX
// ============================================

process.on('SIGTERM', async () => {
  console.log('🛑 Signal SIGTERM reçu, arrêt du bot...');
  await app.stop();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('🛑 Signal SIGINT reçu, arrêt du bot...');
  await app.stop();
  process.exit(0);
});
