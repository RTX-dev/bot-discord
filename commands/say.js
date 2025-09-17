const Discord = require('discord.js')
const client = new Discord.Client({ disableMentions: "all" });
module.exports = {

    run: async(message, args) => {
        let say = args.join(" ");
        message.delete().catch()
        if (!say) return message.reply('Veuillez fournir un message ')
        if (say.includes("@here")) return message.reply("Tu ne peux pas dire ça!").catch(console.error);
        if (say.includes("@everyone")) return message.reply("Tu ne peux pas dire ça!").catch(console.error);
        if (say.includes("https://discord.gg")) return message.reply("Tu ne peux pas dire ça!").catch(console.error);
        if (say.includes("discord.gg")) return message.reply("Tu ne peux pas dire ça!").catch(console.error);
        if (say.includes(".gg/")) return message.reply("Tu ne peux pas dire ça!").catch(console.error);
        if (say.includes("gg/")) return message.reply("Tu ne peux pas dire ça!").catch(console.error);
        message.channel.send(say);
    },
    name: "say",
    aliases: ["say"]
}