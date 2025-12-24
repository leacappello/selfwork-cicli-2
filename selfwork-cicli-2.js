let sommaDispari = 0;
let countDispari = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    // Numero pari
    console.log(i);
  } else {
    // Numero dispari
    sommaDispari += i;
    countDispari++;
  }
}

// Calcolo della media dei numeri dispari
let mediaDispari = sommaDispari / countDispari;

// Stampa della media
console.log('La media dei numeri dispari è: ' + mediaDispari);
