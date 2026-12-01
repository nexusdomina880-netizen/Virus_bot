import { makeWASocket, useMultiFileAuthState } from '@whiskeysockets/baileys';
import fs from 'fs';
import path from 'path';

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    const sock = makeWASocket({
        auth: state,
        printQRInTerminal: true
    });

    // Mappa per salvare i comandi dei plugin
    const plugins = new Map();

    // Caricamento automatico dei plugin dalla cartella 'plugins'
    const pluginPath = path.resolve('./plugins');
    if (fs.existsSync(pluginPath)) {
        const pluginFiles = fs.readdirSync(pluginPath).filter(file => file.endsWith('.js'));
        for (const file of pluginFiles) {
            try {
                const plugin = await import(`./plugins/${file}`);
                if (plugin.command) {
                    const commands = Array.isArray(plugin.command) ? plugin.command : [plugin.command];
                    commands.forEach(cmd => plugins.set(cmd, plugin.run));
                }
            } catch (err) {
                console.error(`Errore nel caricamento del plugin ${file}:`, err);
            }
        }
        console.log(`✅ Caricati con successo ${plugins.size} comandi dai plugin!`);
    }

    // Gestione dei messaggi in arrivo
    sock.ev.on('messages.upsert', async ({ messages }) => {
        const m = messages[0];
        if (!m.message || m.key.fromMe) return;

        const remoteJid = m.key.remoteJid;
        const messageContent = m.message.conversation || m.message.extendedTextMessage?.text || '';
        
        // Controlla se il messaggio inizia con il prefisso (es. '.')
        if (!messageContent.startsWith('.')) return;

        const args = messageContent.slice(1).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();

        // Esegue il comando se esiste nel database dei plugin
        if (plugins.has(commandName)) {
            try {
                await plugins.get(commandName)(sock, m, args);
            } catch (error) {
                console.error(`Errore nell'esecuzione del comando ${commandName}:`, error);
                await sock.sendMessage(remoteJid, { text: '❌ Si è verificato un errore durante l\'esecuzione di questo comando.' }, { quoted: m });
            }
        }
    });

    sock.ev.on('creds.update', saveCreds);
}

startBot();
