const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('**Règlement**')
            .setColor('RED')

            .addField('Voici quelques règles à respecter pour une bonne entente rp, ou bien hrp avec les autres ! ', '``Tout abus sera corrigé par un warn, un mute, un ban...\n Les règles doivent être lues``')
            .addField(':face_with_symbols_over_mouth:', '➤ Tous messages contenant des propos racistes, insultants, homophobes, sexistes sont interdit')
            .addField(':clown:', '➤ Le flood ou spam ou l\'utilisation abusive de MAJ est interdit.')
            .addField(':name_badge:', '➤ S\'acharner sur quelqu\'un parce qu\'il vous a contrarié ne vous apportera rien, si ce n\'est des ennuis. Le harcèlement est loin d\'être accepté dans ce serveur. Gardez votre calme et contactez un membre du staff qui s\'occupera du problème.')
            .addField('🔒', '➤ L\'usurpation d\'identité est formellement interdite et peut conduire à un ban.')
            .addField('😈', '➤ Contenus violents, obscènes ou pornographiques, partie intime nue, sont interdits.')
            .addField(':eyes:', '➤ Demandez impérativement à un admin si vous pouvez faire des pubs.')

            .setFooter('dev by ère té ix', 'http://mykomet.fr/img/e8nZC.gif')
            .setTimestamp())
    },
    name: 'l'
}