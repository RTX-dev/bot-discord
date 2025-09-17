const Discord = require('discord.js')

module.exports = {
    run: message => {

        message.channel.send(new Discord.MessageEmbed()
        .setTitle('Je construit le mur', '\u200B')
        .addField('| |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |\n| |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |', '\u200B')
        .addField(' | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |\n| |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |  | |\n')
        .setThumbnail('https://www.google.com/imgres?imgurl=https%3A%2F%2Fimages.ladepeche.fr%2Fapi%2Fv1%2Fimages%2Fview%2F5caf2bab8fe56f17c17cb746%2Fhd%2Fimage.jpg%3Fv%3D1&imgrefurl=https%3A%2F%2Fwww.ladepeche.fr%2F2019%2F04%2F11%2Fmeurthe-et-moselle-leur-voisin-construit-un-mur-geant-de-6-metres-de-haut-devant-leur-maison%2C8124966.php&tbnid=pZtuAs9_NkszrM&vet=12ahUKEwjPnsSv9_j1AhUGtBQKHWiCAh4QMygIegUIARCxAg..i&docid=wnXsudIO0yQu5M&w=1200&h=500&q=mur%20image&ved=2ahUKEwjPnsSv9_j1AhUGtBQKHWiCAh4QMygIegUIARCxAg')
        .setTimestamp())
    }, 
    name: 'wall'
}
