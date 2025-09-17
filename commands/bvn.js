const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('**CCCV**')
            .setColor('RAMDOM')
            .setDescription('**Bienvenue sur le serveur**')
            .addField('Hésite pas à aller checker les règles', '\u200B')
            .setImage('https://i.gifer.com/4ggq.gif')
            .setFooter('dev by RTX', 'http://mykomet.fr/img/e8nZC.gif')
            .setTimestamp())
    },
    name: 'bvn'
}