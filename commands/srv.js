const Discord = require('discord.js'),
    moment = require('moment')

module.exports = {
    run: message => {
        message.channel.send(new Discord.MessageEmbed()
            .addField('Nom', message.guild.name, true)
            .addField('<a:9041_earthwhite:875818597186957372>  Région', message.guild.region, true)
            .addField('<a:5470redverifiedcheck:874802440170508288>  Membres', `${message.guild.memberCount} membres\n${message.guild.members.cache.filter(member => !member.user.bot).size} humains\n${message.guild.members.cache.filter(member => member.user.bot).size} bots`, true)
            .addFields({ name: '\u200B', value: '\u200B' }, )
            .addField('Salons', `${message.guild.channels.cache.size} salons\n${message.guild.channels.cache.filter(channel => channel.type === 'text').size} salons textuels\n${message.guild.channels.cache.filter(channel => channel.type === 'voice').size} salons vocaux\n${message.guild.channels.cache.filter(channel => channel.type === 'category').size} catégories`, true)
            .addField('Emojis', `${message.guild.emojis.cache.size} emojis\n${message.guild.emojis.cache.filter(emoji => !emoji.animated).size} emojis statiques\n${message.guild.emojis.cache.filter(emoji => emoji.animated).size} emojis animés`, true)
            .addField('Rôles', message.guild.roles.cache.size, true)
            .addFields({ name: '\u200B', value: '\u200B' }, )
            .addField('<a:3296crownemoji4:875818376264564856>  Propriétaire  <a:3296crownemoji4:875818376264564856>', message.guild.owner, true)
            .addField('Date de création', moment(message.guild.createdAt).format('[Le] DD/MM/YYYY [à] HH:mm:ss'), true)
            .addField('<a:7191rainbowboost:875821377662369822>  Nitro boost  <a:7191rainbowboost:875821377662369822>', `Tier : ${message.guild.premiumTier}\nNombre de boosts : ${message.guild.premiumSubscriptionCount}`, true)
            .addFields({ name: '\u200B', value: '\u200B' }, )
            .setFooter(`ID : ${message.guild.id}`)
            .setThumbnail(message.guild.iconURL())
            .setImage(message.guild.bannerURL()))
    },
    name: 'info',
    guildOnly: true
}