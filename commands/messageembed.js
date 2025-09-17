const Discord = require('discord.js')

module.exports = {

    run: async(message, args) => {

        content = args.join(' ')
        if (!content) return message.channel.send('Veuillez entré du text pour que je le traduise en embed'),
            message.delete()
        if (content) {
            const embed = new Discord.MessageEmbed()
                .setDescription(`${content}`)
                .setFooter(`${message.guild.me.displayName}`)
            message.channel.send(embed)
        }
    },
    name: 'embed'
}