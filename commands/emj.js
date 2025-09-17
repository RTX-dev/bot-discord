const Discord = require('discord.js');

module.exports = {
    run: (message, args, client) => {
        const emojis = message.guild.emojis.cache.map(e => e.toString()).join(' ')
        const sltcv = new Discord.MessageEmbed()
            .setTitle('Emoji list')
            .setDescription('cccv')
            .setColor('RANDOM')
            .addField('Emojis :', `${emojis} `)
            .setTimestamp()
            .setFooter('sltcv')
        if (emojis.length > 1024) return message.reply('Erreur, il y à + de 1024 caractères, je ne suis pas capable d\'afficher plus de 20 emojies');
        message.channel.send(sltcv)
    },
    name: 'emot',
    guildOnly: true
}