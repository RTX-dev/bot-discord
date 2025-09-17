const Discord = require("discord.js");
const figlet = require('figlet');

module.exports = {
    run: async(message, args) => {

        let arg = message.content.split(" ").slice(1);
        if (!arg.join(' ')) return message.channel.send("Vous devez spécifier un texte.");
        figlet(arg.join(' '), (err, data) => {
            message.channel.send(data, {
                code: 'ascii'
            });
        });
    },
    name: "ascii",
    aliases: ['aci']
}