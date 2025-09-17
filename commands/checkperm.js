const Discord = require('discord.js');
const {
    Client
} = require('discord.js');
const client = new Client();

module.exports = {

    run: (message, args, client) => {

        const embed = new Discord.MessageEmbed()
            .setTitle(`Premissions du bot :`)
            .setDescription(
                `Ce sont les permissions du bot sur ce serveur. Si <@${client.user.id}> ne les as pas certaines commandes et fonctions seront désactivées!\n
 • \`ADMINISTRATOR\`: ${message.guild.me.permissions.has("ADMINISTRATOR") ? `:green_square:` : `:red_square:`}
 • \`MANAGE_MESSAGES\`: ${message.guild.me.permissions.has("MANAGE_MESSAGES") ? `:green_square:` : `:red_square:`}
 • \`MANAGE_CHANNELS\`: ${message.guild.me.permissions.has("MANAGE_CHANNELS") ? `:green_square:` : `:red_square:`}
 • \`MANAGE_ROLES\`: ${message.guild.me.permissions.has("MANAGE_ROLES") ? `:green_square:` : `:red_square:`}
 • \`KICK_MEMBERS\`: ${message.guild.me.permissions.has("KICK_MEMBERS") ? `:green_square:` : `:red_square:`}
 • \`BAN_MEMBERS\`: ${message.guild.me.permissions.has("BAN_MEMBERS") ? `:green_square:` : `:red_square:`}
 • \`ADD_REACTIONS\`: ${message.guild.me.permissions.has("ADD_REACTIONS") ? `:green_square:` : `:red_square:`}
 • \`MANAGE_EMOJIS_AND_STICKERS\`: ${message.guild.me.permissions.has("MANAGE_EMOJIS_AND_STICKERS") ? `:green_square:` : `:red_square:`}
 • \`VIEW_AUDIT_LOG\`: ${message.guild.me.permissions.has("VIEW_AUDIT_LOG") ? `:green_square:` : `:red_square:`}
 • \`SEND_MESSAGES\`: ${message.guild.me.permissions.has("SEND_MESSAGES") ? `:green_square:` : `:red_square:`}
 • \`MANAGE_MESSAGES\`: ${message.guild.me.permissions.has("MANAGE_MESSAGES") ? `:green_square:` : `:red_square:`}
 • \`EMBED_LINKS\`: ${message.guild.me.permissions.has("EMBED_LINKS") ? `:green_square:` : `:red_square:`}
 • \`ATTACH_FILES\`: ${message.guild.me.permissions.has("ATTACH_FILES") ? `:green_square:` : `:red_square:`}
 • \`USE_EXTERNAL_EMOJIS\`: ${message.guild.me.permissions.has("USE_EXTERNAL_EMOJIS") ? `:green_square:` : `:red_square:`}
 • \`CONNECT\`: ${message.guild.me.permissions.has("CONNECT") ? `:green_square:` : `:red_square:`}
 • \`SPEAK\`: ${message.guild.me.permissions.has("SPEAK") ? `:green_square:` : `:red_square:`}
 `
            )
            .setTimestamp()
            .setColor("#4f545c")
            .setFooter(
                `Demandé par ${message.author.username}`,
                message.author.displayAvatarURL({
                    dynamic: true,
                    format: "png",
                    size: 2048,
                })
            );
        message.channel.send(embed)

    },
    name: "check"
}