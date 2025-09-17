const discord = require('discord.js')



const Discord = require('discord.js');
const client = new Discord.Client();
const { MessageEmbed, DiscordAPIError } = require('discord.js');

module.exports = {

    run: async(message, args) => {
        let user = message.mentions.users.first() || message.author
        let avatar = user.avatarURL({ dynamic: true, size: 4096 })
        if (user) {
            message.channel.send(`**avatar de ${user.username}!**` + `\n ${avatar}`)
        }
    },
    name: "pp"
}