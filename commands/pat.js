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
        request('https://some-random-api.ml/animu/pat', function(error, response, body) {
            const info = JSON.parse(body)
            const embed = new Discord.MessageEmbed()
                .setDescription(`**Pat :**`)
                .setImage(info.link)
            message.channel.send(embed)
        })
    },
    name: "pat"
}