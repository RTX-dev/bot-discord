const Discord = require("discord.js");
module.exports = {


    run: async(message, args) => {

        const channel = await message.guild.channels.create(`ticket: ${message.author.tag}`);
        channel.setParent("881901090549923851", "881915393264975892");

        channel.updateOverwrite(message.guild.id, {
            SEND_MESSAGE: false,
            VIEW_CHANNEL: false,
        });
        channel.updateOverwrite(message.author, {
            SEND_MESSAGE: true,
            VIEW_CHANNEL: true,
        });

        const reactionMessage = await channel.send(new Discord.MessageEmbed()
            .setTitle('**Ticket**')
            .setTitle('le staff vous répondra quand il aura pas la flemme')
            .setColor('RED')

            .addField('`n\'ésitez pas à décrire votre problème en attendent`', '\u200B')
            .addField('<a:3983_My_best_verified:874802943650578462>', '**si votre demmande nécessite un admin ||soyez patient||**')
            .addField('⛔', '- Fermer le ticket')
            .addField('🔒', '- Lock le ticket'))

        try {
            await reactionMessage.react("🔒");
            await reactionMessage.react("⛔");
        } catch (err) {
            channel.send("Erreur d\'envoi d\'emojis !");
            throw err;
        }

        const collector = reactionMessage.createReactionCollector(
            (reaction, user) => message.guild.members.cache.find((member) => member.id === user.id).hasPermission("ADMINISTRATOR"), { dispose: true }
        );

        collector.on("collect", (reaction, user) => {
            switch (reaction.emoji.name) {
                case "🔒":
                    channel.updateOverwrite(message.author, { SEND_MESSAGES: false });
                    break;
                case "⛔":
                    channel.send("Channel supprimé dans 5 secondes!");
                    setTimeout(() => channel.delete(), 5000);
                    break;
            }
        });

        message.channel
        send(new Discord.MessageEmbed()
            .setTitle('**Ticket**')
            .setTitle('Nous seront à vôtre écoute')
            .setColor('BLACK')
            .addField('<a:3983_My_best_verified:874802943650578462>', '**si votre demmande nécessite un admin ||soyez patient||**')
            .then((msg) => {

                setTimeout(() => msg.delete(), 7000);
                setTimeout(() => message.delete(), 3000);
            })
            .catch((err) => {
                throw err;
            }));
    },
    name: "iel"
}