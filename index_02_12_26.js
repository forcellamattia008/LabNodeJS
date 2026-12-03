const ms = require('ms')    // Importa e dichiara il pacchetto ms
const durate = [500,45000, 120000, 7200000, 172800000]  //Crea una lista costante
console.log('--- Conversione Durente ---')  //Print
durate.forEach((tempo)=>{                   // Creazione ciclo for
    const formatoBreve = ms(tempo);
    const formatoEsteso = ms(tempo, {long: true});
    console.log(`${tempo} ms -> ${formatoBreve} (${formatoEsteso})`);
})
