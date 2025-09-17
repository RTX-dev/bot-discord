const Discord = require('discord.js');
const client = new Discord.Client();
const request = require('request')
const fetch = (...args) =>
    import ('node-fetch').then(({
        default: fetch
    }) => fetch(...args));
client.snipes = new Discord.Collection();

module.exports = {
    run: async(message, args) => {
        request('https://some-random-api.ml/animal/kangaroo', function(error, response, body) {
            const info = JSON.parse(body)
            const embed = new Discord.MessageEmbed()
                .setDescription(`**Kangaroo :**`)
                .setImage(info.image)
            message.channel.send(embed)
        })
    },
    name: "kangaroo"
}