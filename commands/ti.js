const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('<a:3983_My_best_verified:874802943650578462> Ticket <a:3983_My_best_verified:874802943650578462>')
            .setColor('BLACK')

            .addField('**.ticket** pour ouvrire un ticket\n', '\u200B')
            .setFooter('dev by RTX')
            .setTimestamp())
    },
    name: 'ti'
}