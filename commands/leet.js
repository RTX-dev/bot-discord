const l33t = require("1337");
const Discord = require("discord.js");

module.exports = {

    run: async(message, args) => {
        let string = args.join(" ");
        if (!string) return message.reply("Veuillez saisir un caractère valide ");
        if (string > 30)
            return message.reply(`Veuillez fournir un texte de moins de 30 caractères`);
        if (string.includes("@here"))
            return message.channel.send(":upside_down: stupid").catch(console.error);
        if (string.includes("@"))
            return message.channel.send(":upside_down: stupid").catch(console.error);
        message.channel.send(l33t(string));
    },
    name: "leet",
    aliases: ["1337"],
    userpermissions: []
};