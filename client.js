const net = require('net');
const readline = require('readline');

const PORT = 8080;
const HOST = 'localhost';

const client = net.createConnection(
    {
        port: PORT,
        host: HOST
    },
    () => {
        console.log('Cliente conectado al servidor TCP');
        console.log('Escribe /help para ver los comandos disponibles');
        console.log('Escribe /exit para cerrar el cliente');
    }
);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askCommand() {
    rl.question('\nbook-api> ', (command) => {
        const cleanCommand = command.trim();

        if (cleanCommand === '/exit') {
            console.log('Cerrando cliente...');
            rl.close();
            client.end();
            return;
        }

        if (cleanCommand.length === 0) {
            console.log('El comando no puede estar vacío');
            askCommand();
            return;
        }

        client.write(cleanCommand);
    });
}

client.on('data', (data) => {
    console.log('\nRespuesta del servidor:');
    console.log(data.toString());

    askCommand();
});

client.on('close', () => {
    console.log('Conexión cerrada');
});

client.on('error', (error) => {
    console.log('Error de conexión:', error.message);
    console.log('Verifica que el servidor esté encendido con npm start');
    rl.close();
});