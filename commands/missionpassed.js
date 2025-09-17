const Discord = require('discord.js');
const client = new Discord.Client();
const request = require('request')
const fetch = (...args) => import('node-fetch').then(({
    default: fetch
}) => fetch(...args));
client.snipes = new Discord.Collection();

module.exports = {

    name: "passed",
    aliases: ['missionpassed'],
    async execute(client, message, args) {
        let user = message.mentions.users.first() || message.author
        let avatar = user.avatarURL({ dynamic: true, size: 4096 })
        //request(``, function (error, response, body) {
            //const info = JSON.parse(body)
            const embed = new Discord.MessageEmbed()
                .setDescription(`**Mission Passed :**\nWorks only on gif pp!`)
                .setImage(`https://some-random-api.ml/canvas/passed?avatar=${avatar}`)
            message.channel.send(embed)
        //})
    }
}