const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('**<:891346968029315122:918246526231408742> êtes vous sûr de vouloir ban ce membre <:891346968029315122:918246526231408742>**', '\u200B')
            .setColor('GREEN')
            .addField('Si oui, écrivez vban+ (mention de la personne', '\u200B')
            .setImage('https://c.tenor.com/EIHVdrTpehMAAAAi/grafuroam-ban.gif')
            .setFooter('dev by RTX', 'http://mykomet.fr/img/e8nZC.gif')
            .setTimestamp())
    },
    name: 'ban'
}