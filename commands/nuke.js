const Discord = require('discord.js'),
    config = require('../config.json')

module.exports = {
    run: async (message, args) => {
        if (!message.member.hasPermission('MANAGE_CHANNEL')) return;
        if (!message.guild.me.hasPermission('MANAGE_CHANNELS')) return message.reply('I need manage channel permission')

        await message.channel.clone().then((ch) => {
            ch.setParent(message.channel.parent.id);
            ch.setPosition(message.channel.position);
            message.channel.delete();

            ch.send(' NUKED\nhttps://thumbs.gfycat.com/CraftySnivelingGoshawk-size_restricted.gif')
        })
    },
    name: 'nuke',
    guildOnly: true
}