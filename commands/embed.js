const discord = require('discord.js')
const pagination = require('discord.js-pagination');

module.exports = {
    run: async message => {


        const page1 = new discord.MessageEmbed()
            .setTitle('IYIX BOT')
            .setColor('RANDOM')
            .addField('Page 1', ('``accueil``'))
            .addField('Page 2', ('``modération``'))
            .addField('Page 3, 4, 5', ('``commandes fun``'))
            .setImage("https://i.pinimg.com/originals/26/b0/90/26b090a96910294491e4352986302937.gif")


        const page2 = new discord.MessageEmbed()
            .setTitle('modération')
            .setDescription('commandes modérations')
            .setColor('RANDOM')
            .setThumbnail('https://lh3.googleusercontent.com/proxy/oRwMEpxhuEWPF-hHcDaYgOqpi1eOYESx8J4qi0bnkCRcnq7JaMeZeKsg-4-TpMPq4huD4WgqT1uP7iSNXhpiMvGZBiluDmVVo4eafciC_A')
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'nuke', value: '``clear le channel entier``', inline: true }, { name: 'clear', value: '``clear <nombre de messages>``', inline: true }, { name: 'kick', value: '``exclure un membre du serveur``', inline: true }, )
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'ban', value: '``Bannir un membre``', inline: true }, { name: '\u200B', value: '\u200B', inline: true }, { name: 'unban', value: '``unban un membre``', inline: true }, )


        const page3 = new discord.MessageEmbed()
            .setTitle('Fun')
            .setDescription('Commandes fun')
            .setColor('RANDOM')
            .setThumbnail('https://www.funzen.net/fr/wp-content/uploads/2019/10/Comment-mettre-un-gif-dans-PowerPoint-Mise-a-jour.gif')
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'ri', value: '``rôle info``', inline: true }, { name: 'ui', value: '``user-info``', inline: true }, { name: 'si', value: '``serveur-info``', inline: true }, )
            .addFields({ name: '\u200B', value: '\u200B' }, { name: '\u200B', value: '\u200B' }, { name: 'ball', value: '``ball <phrase> (reponse, oui, non, peut être, évidement)``', inline: true }, { name: 'poll', value: '``poll <question> | 1er choix | 2eme choix(25 choix possibles)``', inline: true }, { name: 'say', value: '``<ecrit un texte(emoji de base accepté)>``', inline: true }, )
            .addFields({ name: '\u200B', value: '\u200B' }, { name: '\u200B', value: '\u200B' }, { name: 'ascii', value: '``écrit un message en ascii``', inline: true }, { name: 'leet', value: '``écrit un message comme un h4ck3ur``', inline: true }, { name: 'meme', value: '``genère un meme``', inline: true }, )

        const page4 = new discord.MessageEmbed()
            .setTitle('Fun2')
            .setDescription('Commandes fun')
            .setColor('RANDOM')
            .setThumbnail('https://www.funzen.net/fr/wp-content/uploads/2019/10/Comment-mettre-un-gif-dans-PowerPoint-Mise-a-jour.gif')
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'pp', value: '``Affiche votre pp``', inline: true }, { name: 'b', value: '`` b encode\n b decode``', inline: true }, { name: 'ping', value: '``Latence entre le bot et vous``', inline: true }, { name: 'emot', value: '``Affiche touts les emojies du serveur``', inline: true }, { name: 'ph', value: '``fake commentaire sur Pornhub``', inline: true })
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'check', value: '``vérrifie les perms ``', inline: true }, { name: '\u200B', value: '\u200B', inline: true }, { name: '\u200B', value: '\u200B', inline: true }, { name: '\u200B', value: '\u200B', inline: true }, { name: '\u200B', value: '\u200B', inline: true })

        const page5 = new discord.MessageEmbed()
            .setTitle('Fun2')
            .setDescription('Commandes fun')
            .setColor('RANDOM')
            .setThumbnail('https://www.funzen.net/fr/wp-content/uploads/2019/10/Comment-mettre-un-gif-dans-PowerPoint-Mise-a-jour.gif')
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'fox', value: '``générateur d\'image de renard``', inline: true }, { name: 'cat', value: '``générateur d\'image de chat``', inline: true }, { name: 'dog', value: '``générateur d\'image de chien``', inline: true }, { name: 'kangaroo', value: '``générateur d\'image de kangourou``', inline: true }, { name: 'raccoon', value: '``générateur d\'image de raton laveur``', inline: true })
            .addFields({ name: '\u200B', value: '\u200B' }, { name: 'koala', value: '``générateur d\'image de koala``', inline: true }, { name: 'bird', value: '``générateur d\'image d\'oiseau``', inline: true }, { name: '\u200B', value: '\u200B', inline: true }, { name: '\u200B', value: '\u200B', inline: true }, { name: '\u200B', value: '\u200B', inline: true })


        const pages = [
            page1,
            page2,
            page3,
            page4,
            page5
        ]

        const emoji = ["⏪", "⏩"]

        const timeout = '50000'

        pagination(message, pages, emoji, timeout)
        console.log('help demmandé')
    },
    name: "h"
}