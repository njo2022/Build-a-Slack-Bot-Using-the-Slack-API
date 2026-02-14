/**
 * EXEMPLES DE COMMANDES SUPPLÉMENTAIRES
 * 
 * Ce fichier contient des exemples de commandes que vous pouvez ajouter
 * à votre bot Slack. Copiez le code dans bot.js pour les utiliser.
 */

// ============================================
// 1. COMMANDE : Obtenir une citation inspirante
// ============================================

app.message('citation', async ({ message, say }) => {
  const citations = [
    "Le succès, c'est tomber sept fois et se relever huit. - Proverbe japonais",
    "La seule façon de faire du bon travail est d'aimer ce que vous faites. - Steve Jobs",
    "L'avenir appartient à ceux qui croient en la beauté de leurs rêves. - Eleanor Roosevelt",
    "Ce n'est pas parce que les choses sont difficiles que nous n'osons pas, c'est parce que nous n'osons pas qu'elles sont difficiles. - Sénèque",
    "Le meilleur moment pour planter un arbre était il y a 20 ans. Le deuxième meilleur moment est maintenant. - Proverbe chinois"
  ];
  
  const citationAleatoire = citations[Math.floor(Math.random() * citations.length)];
  
  await say({
    blocks: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `💡 *Citation du moment*\n\n_"${citationAleatoire}"_`
        }
      }
    ]
  });
});

// ============================================
// 2. COMMANDE : Lancer un dé
// ============================================

app.message(/^lance (?:un )?d[éeè]s?$/i, async ({ message, say }) => {
  const resultat = Math.floor(Math.random() * 6) + 1;
  const emojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣'];
  
  await say({
    text: `🎲 Vous avez obtenu un ${resultat} !`,
    blocks: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `🎲 *Lancer de dé*\n\nVous avez obtenu : *${emojis[resultat - 1]} ${resultat}*`
        }
      }
    ]
  });
});

// ============================================
// 3. COMMANDE : Pile ou face
// ============================================

app.message(/pile ou face/i, async ({ message, say }) => {
  const resultat = Math.random() < 0.5 ? 'pile' : 'face';
  const emoji = resultat === 'pile' ? '🪙' : '💰';
  
  await say({
    blocks: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `${emoji} *Pile ou Face*\n\nRésultat : *${resultat.toUpperCase()}*`
        }
      }
    ]
  });
});

// ============================================
// 4. COMMANDE : Calculatrice simple
// ============================================

app.message(/^calcul(?:e)?\s+(.+)$/i, async ({ message, context, say }) => {
  try {
    const expression = context.matches[1];
    // ⚠️ En production, utilisez une bibliothèque comme math.js pour plus de sécurité
    // Ceci est juste un exemple simplifié
    const resultat = eval(expression.replace(/[^0-9+\-*/().]/g, ''));
    
    await say({
      blocks: [
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `🧮 *Calculatrice*\n\n\`${expression}\` = *${resultat}*`
          }
        }
      ]
    });
  } catch (error) {
    await say("❌ Désolé, je n'ai pas pu calculer cette expression. Vérifiez la syntaxe.");
  }
});

// ============================================
// 5. COMMANDE : Compte à rebours / Timer
// ============================================

app.message(/^timer\s+(\d+)\s*(secondes?|minutes?|s|m)?$/i, async ({ message, context, say, client }) => {
  const duree = parseInt(context.matches[1]);
  const unite = context.matches[2] || 'secondes';
  const enSecondes = (unite.startsWith('m')) ? duree * 60 : duree;
  
  await say(`⏱️ Timer de ${duree} ${unite} démarré pour <@${message.user}> !`);
  
  setTimeout(async () => {
    await client.chat.postMessage({
      channel: message.channel,
      text: `⏰ <@${message.user}> Votre timer de ${duree} ${unite} est terminé !`
    });
  }, enSecondes * 1000);
});

// ============================================
// 6. COMMANDE : Météo (version simplifiée - exemple)
// ============================================

app.message(/^m[ée]t[ée]o\s+(.+)$/i, async ({ message, context, say }) => {
  const ville = context.matches[1];
  
  // ⚠️ Pour une vraie intégration, utilisez une API météo comme OpenWeatherMap
  await say({
    blocks: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `🌤️ *Météo pour ${ville}*\n\nPour obtenir la météo réelle, intégrez une API comme OpenWeatherMap dans votre bot.`
        }
      },
      {
        type: "context",
        elements: [
          {
            type: "mrkdwn",
            text: "💡 _Exemple d'intégration d'API à développer_"
          }
        ]
      }
    ]
  });
});

// ============================================
// 7. COMMANDE : Rappel / Reminder
// ============================================

app.message(/^rappelle?(?:-moi)?\s+dans\s+(\d+)\s*(minutes?|heures?|m|h)\s+(?:de\s+)?(.+)$/i, async ({ message, context, say, client }) => {
  const duree = parseInt(context.matches[1]);
  const unite = context.matches[2];
  const texteRappel = context.matches[3];
  
  const enMinutes = (unite.startsWith('h')) ? duree * 60 : duree;
  const enMs = enMinutes * 60 * 1000;
  
  await say(`✅ Rappel programmé dans ${duree} ${unite} : "${texteRappel}"`);
  
  setTimeout(async () => {
    await client.chat.postMessage({
      channel: message.channel,
      text: `⏰ <@${message.user}> Rappel : ${texteRappel}`
    });
  }, enMs);
});

// ============================================
// 8. COMMANDE : Sondage rapide
// ============================================

app.message(/^sondage\s+(.+)\s*\?\s*$/i, async ({ message, context, say, client }) => {
  const question = context.matches[1];
  
  const result = await say({
    blocks: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `📊 *Sondage*\n\n${question} ?`
        }
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: "Réagissez avec 👍 pour Oui ou 👎 pour Non"
        }
      }
    ]
  });
  
  // Ajouter automatiquement les réactions
  await client.reactions.add({
    channel: message.channel,
    timestamp: result.ts,
    name: 'thumbsup'
  });
  
  await client.reactions.add({
    channel: message.channel,
    timestamp: result.ts,
    name: 'thumbsdown'
  });
});

// ============================================
// 9. COMMANDE : Blague aléatoire
// ============================================

app.message(/^blague$/i, async ({ message, say }) => {
  const blagues = [
    {
      question: "Qu'est-ce qu'un crocodile qui surveille une maison ?",
      reponse: "Un Lacoste de sécurité !"
    },
    {
      question: "Pourquoi les poissons n'aiment pas jouer au tennis ?",
      reponse: "Parce qu'ils ont peur du filet !"
    },
    {
      question: "Qu'est-ce qu'un cheval sur un tracteur ?",
      reponse: "Un cheval-vapeur !"
    },
    {
      question: "Que fait une fraise sur un cheval ?",
      reponse: "Tagada tagada !"
    }
  ];
  
  const blagueAleatoire = blagues[Math.floor(Math.random() * blagues.length)];
  
  await say({
    blocks: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `😄 *Blague du jour*\n\n${blagueAleatoire.question}`
        }
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `_${blagueAleatoire.reponse}_`
        }
      }
    ]
  });
});

// ============================================
// 10. COMMANDE : Statut du bot
// ============================================

app.message(/^statut$/i, async ({ message, say }) => {
  const uptime = process.uptime();
  const heures = Math.floor(uptime / 3600);
  const minutes = Math.floor((uptime % 3600) / 60);
  const secondes = Math.floor(uptime % 60);
  
  await say({
    blocks: [
      {
        type: "header",
        text: {
          type: "plain_text",
          text: "📊 Statut du Bot",
          emoji: true
        }
      },
      {
        type: "section",
        fields: [
          {
            type: "mrkdwn",
            text: `*Statut:*\n✅ Actif`
          },
          {
            type: "mrkdwn",
            text: `*Temps d'activité:*\n${heures}h ${minutes}m ${secondes}s`
          },
          {
            type: "mrkdwn",
            text: `*Version:*\n1.0.0`
          },
          {
            type: "mrkdwn",
            text: `*Mémoire utilisée:*\n${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`
          }
        ]
      }
    ]
  });
});

// ============================================
// NOTES D'UTILISATION
// ============================================

/*
Pour ajouter ces commandes à votre bot :

1. Ouvrez le fichier bot.js
2. Copiez les exemples de commandes ci-dessus
3. Collez-les avant la section "DÉMARRAGE DU BOT"
4. Redémarrez votre bot avec : npm start
5. Testez les nouvelles commandes dans Slack !

Exemples d'utilisation dans Slack :
- citation
- lance un dé
- pile ou face
- calcule 5 + 3 * 2
- timer 30 secondes
- météo Paris
- rappelle-moi dans 5 minutes de faire une pause
- sondage Pizza ou Burger ?
- blague
- statut

N'oubliez pas de mettre à jour la commande "aide" pour inclure
les nouvelles commandes disponibles !
*/
