☣️ VIRUS BOT ☣️

INSTALLATION & OPERATING MANUAL

👑 OWNER: MORTEX
🟢 SYSTEM STATUS: ONLINE
☣️ PROJECT: VIRUS BOT

━━━━━━━━━━━━━━━━━━━━

📱 METODO 1 — TERMUX

Per installare e avviare Virus Bot tramite Android.

🧪 01 — PREPARAZIONE

Apri Termux ed esegui:

pkg update && pkg upgrade -y

Installa gli strumenti necessari:

pkg install nodejs-lts git -y

Verifica le installazioni:

node -v
npm -v
git --version

🦠 02 — DOWNLOAD DEL PROGETTO

Scarica il repository ufficiale:

git clone URL_DEL_REPOSITORY

Entra nella cartella:

cd NOME_CARTELLA

⚙️ 03 — INSTALLAZIONE

Installa le dipendenze:

npm install

Controlla che il progetto contenga il file principale e il file package.json.

Se il progetto utilizza un file .env.example, crea la configurazione:

cp .env.example .env

Inserisci le credenziali richieste dal progetto senza condividerle con altre persone.

🚀 04 — AVVIO DEL BOT

Avvia Virus Bot:

npm start

Se il progetto utilizza uno script di avvio diverso, consulta gli script presenti nel package.json.

🟢 VIRUS BOT — STARTED

━━━━━━━━━━━━━━━━━━━━

💻 METODO 2 — VPS / LINUX

Questo metodo permette di mantenere il servizio operativo anche quando il telefono è spento.

⚙️ 01 — INSTALLAZIONE COMPONENTI

Su una VPS Ubuntu:

sudo apt update && sudo apt upgrade -y

Installa Git e Node.js:

sudo apt install git nodejs npm -y

Verifica:

node -v
npm -v
git --version

🧬 02 — DOWNLOAD

git clone URL_DEL_REPOSITORY
cd NOME_CARTELLA

🧪 03 — DIPENDENZE

npm install

🔥 04 — INSTALLAZIONE PM2

PM2 permette di gestire il processo del bot.

sudo npm install -g pm2

Avvia il progetto:

pm2 start npm --name "virus-bot" -- start

Salva la configurazione:

pm2 save

Configura l’avvio automatico:

pm2 startup

Esegui anche il comando aggiuntivo mostrato da PM2.

━━━━━━━━━━━━━━━━━━━━

☣️ SYSTEM MONITORING

📊 CONTROLLO DEL SISTEMA

Visualizza i processi:

pm2 list

Visualizza i registri:

pm2 logs virus-bot

Riavvia il servizio:

pm2 restart virus-bot

Arresta il servizio:

pm2 stop virus-bot

Rimuovi il processo da PM2:

pm2 delete virus-bot

━━━━━━━━━━━━━━━━━━━━

🛡️ SECURITY PROTOCOL

* Non condividere token e credenziali.
* Utilizzare esclusivamente API e integrazioni autorizzate.
* Non inviare messaggi indesiderati o automatizzati a persone che non hanno dato il consenso.
* Proteggere le sessioni e i dati degli utenti.
* Mantenere aggiornate le dipendenze.
* Configurare limiti di utilizzo e gestione degli errori.

━━━━━━━━━━━━━━━━━━━━

🧬 SYSTEM OPERATORS

👑 OWNER: MORTEX

☣️ SYSTEM: VIRUS BOT

🟢 STATUS: ONLINE

«FOUNDER & DEVELOPER OF VIRUS BOT»

━━━━━━━━━━━━━━━━━━━━

☣️ VIRUS BOT • POWERED BY MORTEX 🦠

SYSTEM ONLINE — END OF PROTOCOL
