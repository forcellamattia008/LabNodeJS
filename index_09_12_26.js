import { getMakes } from '@meterapp/vehicle-db';

// Ottieni lista delle marche di veicoli nel database
const Marche = getMakes();
console.log("Marche disponibili:", Marche.length);

// Filtra i dati 
const MarcheMoto = Marche.filter(m => m.vehicleTypeId === 'Motorcycle');
console.log("Marche di moto:", MarcheMoto);