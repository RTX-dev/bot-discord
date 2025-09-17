const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('**Règlement**')
            .setTitle('La Croix Rouge Server')
            .setColor('RED')

            .addField('ya un règlement askip', '\u200B')
            .addField('🔒', '➤ **L\'usurpation d\'identité est formellement interdite et peut conduire à un ban.**')
            .addField('😈', '➤ **Contenus violents, obscènes ou pornographiques, partie intime nue, sont interdits.**')
            .addField('**Comportement :**', '\u200B')
            .addField('**Espaces de discussions textuels :**', '\u200B')
            .addField('\n →	Interdiction de spoil n\'importe quel film, animé dans un autre channel non dédié à ces propos.\n → Veillez à bien utiliser les channels appropriés.', '\u200B')
            .addField('POV', '**Owner = Dictateur**')
            .addField('🔗', 'Charte d’Utilisation de la Communauté Discord -> https://discord.com/guidelines Conditions d\'Utilisation de Discord -> https://discord.com/terms  \n s\'appliquent à tous les serveurs, dont celui-ci.')
            .setFooter('dev by RTX', 'http://mykomet.fr/img/e8nZC.gif')
            .setTimestamp())
    },
    name: 'lcr'
}