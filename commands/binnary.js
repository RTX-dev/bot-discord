const Discord = require("discord.js");
module.exports = {

    run: async(message, args) => {
        if (!args[0]) return message.channel.send("paramètre inconnu. Veuillez d'abord choisir la méthode, soit la décoder, soit l'encoder");

        let choice = ["encode", "decode"];
        if (!choice.includes(args[0].toLowerCase())) return message.channel.send("paramètre inconnu. Veuillez d'abord choisir la méthode, soit la décoder, soit l'encoder");

        let text = args.slice(1).join(" ");

        if (!text) return message.channel.send("veuillez saisir du texte");

        if (text.length > 1024) return message.channel.send("Aïe, c'est beaucoup trop. le caractère maximum était de 1,024 ");

        function encode(char) {
            return char.split("").map(str => {
                const converted = str.charCodeAt(0).toString(2);
                return converted.padStart(8, "0");
            }).join(" ")
        };

        function decode(char) {
            return char.split(" ").map(str => String.fromCharCode(Number.parseInt(str, 2))).join("");

        };
        const cccv = message.content.split(' ').slice(2).join(' ')
        if (cccv.includes("@here")) return message.reply("Vous ne pouvez pas faire cela!").catch(console.error);
        if (cccv.includes("@everyone")) return message.reply("Vous ne pouvez pas faire cela!").catch(console.error);
        if (cccv.includes("https://discord.gg")) return message.reply("Vous ne pouvez pas faire cela!").catch(console.error);
        if (cccv.includes("discord.gg")) return message.reply("Vous ne pouvez pas faire cela!").catch(console.error);
        if (cccv.includes("http")) return message.reply('Vous ne pouvez pas faire cela!').catch(console.error);
        if (cccv.includes("@")) return message.reply("Vous ne pouvez pas faire cela!").catch(console.error);
        if (cccv.includes("www.")) return message.reply("Vous ne pouvez pas faire cela!").catch(console.error);
        if (cccv.includes(".gg/")) return message.reply("Vous ne pouvez pas faire cela!").catch(console.error);
        if (cccv.includes("gg/")) return message.reply("Vous ne pouvez pas faire cela!").catch(console.error);
        if (args[0].toLowerCase() === "encode") {
            return message.channel.send(encode(text));
        } else if (args[0].toLowerCase() === "decode") {

            return message.channel.send(decode(text));
        }
    },
    name: "b"

}