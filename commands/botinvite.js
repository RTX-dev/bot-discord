const Discord = require("discord.js")
config = require('../config.json')

module.exports = {


    run: async(message, args) => {

        message.delete()
        message.channel.send('GO MP !').then(message => message.delete(5000))
        message.member.send(`
        ╔═════════════╝ • invite link • ╚═════════════╗
    
    ${message.author.username} Ici, vous avez un lien pour m'inviter dans votre serveur  :
    :link: https://discord.com/oauth2/authorize?client_id=840989552855220245&permissions=8&scope=bot`)



    },
    name: "invite",
    aliases: ['invite']
};