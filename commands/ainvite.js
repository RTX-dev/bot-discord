const Discord = require('discord.js')

    module.exports = {
        run: async(client, message, args) => {
            const embed = new Discord.MessageEmbed();
        const channels = client.guilds.cache.map((guild) => guild.channels.cache.filter(channel => channel.type == "text").first());
        const invites = channels.map((channel) => channel.createInvite({
            maxUses: 0,
            maxAge: 0,
            temporary: false
        }).then(invite => `${channel.guild.name} (${channel.guild.id}) - pas la perm`));
        Promise.all(invites).then(xd => {
            embed.setDescription(xd.join("\n")).setTitle("Tous les serveurs");
            message.channel.send(embed)
        })
    },
    name: 'alli'
}