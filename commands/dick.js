const Discord = require('discord.js')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .setTitle('**Dick planted**')
            .setColor('BLACK')
            .addField('……………………„„-~^^~„-„„\n ………………„-^* : : „ : : : : -„\n…………..„- : : :„„--/ : : : : : : : \'\'\n…………./ : : „-* . .| : : : : : : : : ' | '')
            .setImage('https://i.gifer.com/4ggq.gif')
            .setFooter('dev by RTX', 'http://mykomet.fr/img/e8nZC.gif')
            .setTimestamp())
    },
    name: 'dick'
}