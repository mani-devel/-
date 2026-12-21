// 𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻 — setting/config.js
// Ye file tumhari apni hai — naam, number, channel yahan se badlo.
// Database band hai: bot local files se chalta hai, koi MongoDB nahi chahiye.
const fs = require('fs')

global.owner = "923406817434" // owner ka number, country code ke saath
global.OWNER_NAME = "𝑴𝑨𝑵𝑰 𝑯𝑨𝑪𝑲𝑬𝑹"
global.BOT_NAME = "𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻"
global.botName = "𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻"
global.botname = "𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻"
global.creatorName = "𝑴𝑨𝑵𝑰"
global.author = "𝑴𝑨𝑵𝑰"
global.footer = "𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻"
global.version = "V1"
global.location = "𝐏𝐀𝐊𝐈𝐒𝐓𝐀𝐍 𝐒𝐀𝐑𝐆𝐎𝐃𝐇𝐀"

global.logo = "https://i.postimg.cc/VLVnykrh/6.png"
global.banner = "https://i.postimg.cc/VLVnykrh/6.png"
global.menuImages = ["https://i.postimg.cc/VLVnykrh/6.png"]
global.channelJid = "120363432469471138@newsletter"
global.channelName = "𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻"

// Database OFF — bina database ke chalega, sessions/settings local disk par.
global.database = false
global.mongoUri = ""

global.prefa = ['.', '!', '#', '/', '@']
global.xprefix = '.'
global.status = false // false = self mode, true = public mode

global.link = "https://whatsapp.com/channel/0029VbEyN6Q0bIdnRkcKMK3C"
global.wagc = "https://whatsapp.com/channel/0029VbEyN6Q0bIdnRkcKMK3C"
global.thumbnail = "https://i.postimg.cc/VLVnykrh/6.png"
global.packname = "𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻 𝑺𝑻𝑰𝑪𝑲𝑬𝑹"
global.themeemoji = "❤️"

global.autoRecording = false
global.autoTyping = false
global.autorecordtype = false
global.autoread = false
global.autobio = true
global.autoswview = false

global.mess = {
  wait: "⏳ 𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻 soch raha hai...",
  success: "✔️ Done — 𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻",
  on: "✔️ 𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻 ACTIVE",
  off: "❌ OFF",
  query: { text: "Text kahan hai?", link: "Link kahan hai?" },
  error: { fitur: "Sorry, is feature me error aaya. Dobara try karo ya owner se rabta karo." },
  only: {
    group: "Sorry, ye feature sirf group me chalti hai.",
    private: "Sorry, ye feature sirf private chat me chalti hai.",
    owner: "Aap owner nahi hain, is liye ye command use nahi kar sakte. Ye command sirf 𝑹𝑰𝒁𝒁𝑼 𝑴𝑫 𝑩𝑶𝑻 ke owner ke liye hai.",
    premium: "👑 Ye premium command hai — premium lene ke liye owner se rabta karein.",
    admin: "Sorry, ye feature sirf group admins ke liye hai.",
    badmin: "Pehle bot ko group admin banao.",
  }
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
