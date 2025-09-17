const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('**Règlement**')
            .setColor('BLACK')

            .addField('Voici quelques règles à respecter pour une bonne entente ! ', '▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬')
            .addField(':face_with_symbols_over_mouth:', '➤ Tous messages contenant des propos racistes, insultants, homophobes, sexistes sont interdit')
            .addField(':clown:', '➤ Le flood ou spam ou l\'utilisation abusive de MAJ est interdit.')
            .addField(':name_badge:', '➤ Le harcèlement n\'est pas accepté dans ce serveur. Gardez votre calme et contactez un membre du staff qui s\'occupera du problème.')
            .addField('🔒', '➤ L\'usurpation d\'identité est formellement interdite et peut conduire à un ban.')
            .addField('😈', '➤ Contenus violents, obscènes ou pornographiques, partie intime nue, sont interdits, sauf dans channel NSFW().')
            .addField(':eyes:', '➤ Demandez à un co-créateur minimum pour les partenariats')

            .addField('🔗', 'Charte d’Utilisation Discord->https://discord.com/guidelines \nConditions d\'Utilisation de Discord -> https://discord.com/terms  \n\n s\'appliquent à tous les serveurs, dont celui-ci.')
            .setImage('https://i.pinimg.com/originals/dd/53/cd/dd53cd705f8aae86aa24b8f88e33344c.gif')
            .setFooter('dev by ère té ix', 'http://mykomet.fr/img/e8nZC.gif')
            .setTimestamp())
    },
    name: 't'
}