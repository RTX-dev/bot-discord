const Discord = require('discord.js'),
    moment = require('moment')

module.exports = {
    run: (message, args, client) => {
        const member = message.mentions.members.first() || message.member
        const role = member.roles.highest
        const permissions = role.permissions.toArray().map((p) => (`${p}`)).join('\n');
        const avatar = member.user.displayAvatarURL({ dynamic: true })
        message.channel.send(new Discord.MessageEmbed()
            .addField('Membre', member, false)
            .addField('Tag', member.user.tag, false)
            .addField('Date de création du compte', moment(member.user.createdAt).format('[Le] DD/MM/YYYY [à] HH:mm:ss'), false)
            .addField('Date d\'arrivée sur le serveur', moment(member.joinedAt).format('[Le] DD/MM/YYYY [à] HH:mm:ss'), false)
            .addField('Date de début de boost', member.premiumSince ? moment(member.premiumSince).format('[Le] DD/MM/YYYY [à] HH:mm:ss') : 'Ne boost pas', false)
            .addField('Roles', member.roles.cache.sort((a, b) => b.rawPosition - a.rawPosition).reduce((a, b) => `${a}, ${b}`), false)
            .addField('Permissions', permissions, false)
            .setThumbnail(avatar)
            .setFooter(`ID : ${member.id}`))
    },
    name: 'ui',
    guildOnly: true
}