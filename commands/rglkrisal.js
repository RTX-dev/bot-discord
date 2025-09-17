const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('**Règlement**')
            .setTitle('Kristal One')
            .setColor('RED')

            .addField('Guette le règlement cousin', '\u200B')
            .addField(':face_with_symbols_over_mouth:', '➤ **Tous messages contenant des propos racistes, insultants, homophobes, sexistes sont interdit**')
            .addField(':clown:', '➤ **Le spam ou l\'utilisation abusive de MAJ est interdit.**')
            .addField(':name_badge:', '➤ **Toutes photos de profil ou bannières choquantes peuvent conduire à une sanction.**')
            .addField('🔒', '➤ **L\'usurpation d\'identité est formellement interdite et peut conduire à un ban.**')
            .addField('😈', '➤ **Contenus violents, obscènes ou pornographiques, partie intime nue, sont interdits.**')
            .addField(':eyes:', '➤ **Troll accepté avec retenue, pas de forcing avec les Soundboards en vocal. (spoil interdit au passage)**')

            .addField('**Comportement :**', '\u200B')
            .addField(' Respecter le règlement.\n → Pas de contenus pédophiles ; pornographiques.\n → Pas de PUB en mp.', '\u200B')

            .addField('**Espaces de discussions textuels :**', '\u200B')
            .addField('\n →	Interdiction de spoil n\'importe quel film, animé ou autres sous peine de sanctions.\n → Veuillez à bien utiliser les channels appropriés.', '\u200B')
            .addField('POV', '**:tada:bienvenue sur le serveur!! :tada:**')
            .addField('🔗', 'Charte d’Utilisation de la Communauté Discord -> https://discord.com/guidelines Conditions d\'Utilisation de Discord -> https://discord.com/terms  \n s\'appliquent à tous les serveurs, dont celui-ci.')
            .setFooter('dev by RTX')
            .setTimestamp())
    },
    name: 'kristal'
}