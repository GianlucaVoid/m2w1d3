/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Se sei in difficoltà puoi chiedere aiuto a un Teaching Assistant
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per farlo puoi utilizzare il terminale Bash, quello di VSCode o quello del tuo sistema operativo (se utilizzi macOS o Linux)
*/

/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.
*/


//Number: è un numero, come quelli che usi per contare o fare i calcoli. Può essere grande o piccolo, intero o con la virgola. Per esempio: 5, 100 o 3.14.
//String: è una parola o una frase scritta tra virgolette. Serve per scrivere testi, come un nome o un messaggio. Per esempio: “Ciao”, “Mela”, “123”.
//Boolean: è una risposta che può essere solo “vero” o “falso”.(binaria) È come un interruttore: acceso o spento. Si usa per dire sì o no.
//Undefined: è una scatola che esiste ma non ha ancora niente dentro. È come un barattolo che non è stato ancora riempito.
//Null: è un valore che indica che dentro non c’è niente, di proposito. È come una scatola che potrebbe avere qualcosa, ma che hai deciso di lasciare vuota.
//BigInt: è un numero molto, molto grande, più grande di quelli normali. È come contare tutte le stelle del cielo.
//Symbol: è un nome segreto e unico che nessuno può copiare. Serve per creare etichette speciali conosciute solo da chi le ha fatte.


/* ESERCIZIO 2
 Descrivi cos'è un oggetto in JavaScript, con parole tue.
*/

//Object: è una scatola grande che contiene tante piccole informazioni insieme. Dentro ci possono essere nomi, numeri o altre scatole. È come una scheda con il nome, l’età e il colore preferito di una persona.

/* ESERCIZIO 3
 Scriti il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/

let num1 = 9;
let num2 = 7;

let somma = num1 + num2;

console.log(somma);




/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/
let x = 12;

console.log('il risultato di x e questo',x);

/* ESERCIZIO 5
 Crea una variable chiamata "name" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

let name = 'gianluca'

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

let sottrazione = 4 - x;

console.log('questa e la sottrazione',sottrazione);

/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 Infine, verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
 NON HAI BISOGNO DI UN BLOCCO IF/ELSE. E' sufficiente utilizzare console.log().
*/

let name1 = 'jonh';
let name2 = 'Jonh';

//let differenza = name1 !== name2;
//let disuguaglianza  name1 == name2.toLowerCase();
//DA FARSI SPIEGARE
//console.log(differenza);
console.log(name1 !== name2);
//console.log(disuguaglianza);
console.log(name1 == name2.toLowerCase());
