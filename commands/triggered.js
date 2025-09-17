const Discord = require('discord.js');
const client = new Discord.Client();
const request = require('request')
const fetch = (...args) =>
    import ('node-fetch').then(({
        default: fetch
    }) => fetch(...args));
client.snipes = new Discord.Collection();

module.exports = {

    run: (message, args, client) => {
        let user = message.mentions.users.first() || message.author
        let avatar = user.avatarURL({ dynamic: true, size: 4096 })
            //request(``, function (error, response, body) {
            //const info = JSON.parse(body)
        const embed = new Discord.MessageEmbed()
            .setDescription(`**Triggered :**\nWorks only on gif pp!`)
            .setImage(`https://some-random-api.ml/canvas/triggered?avatar=${avatar}`)
        message.channel.send(embed)
            //})
    },

    name: "trig"
}