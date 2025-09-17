const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('**Règlement**')
            .setTitle('règlement')
            .setDescription('liste des serveurs sour le règlement de IYIX')
            .setColor('RED')
            .addField('serveur **🌟・Caprisun**', '//caprisun')
            .addField('serveur **🌌Space🌌**', '//space')
            .addField('serveur **Arksin\'s Friend', '//arksin')
            .addField('serveur **Kristal One**', '//kristal')
            .addField('serveur **La Croix Rouge**', '//lcr')
            .addField('serveur **RTX $quad**', '//rtx')
            .setFooter('dev by RTX', 'http://mykomet.fr/img/e8nZC.gif')
            .setTimestamp())
    },
    name: 'rgl'
}