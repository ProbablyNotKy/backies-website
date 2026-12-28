/** Real comments from customers, taken from our chats. Never add one that a customer did not write. */
export type Quote = { id: string; text: string; who: string; said?: string };
export const quotes: Quote[] = [
  { id: 'poster', text: "Next time I have a poster task, I'll hire you again.", who: 'A poster customer.', said: 'Nanti kalau ada task poster lagi saya hire service dari kamu la ya.' },
  { id: 'printing', text: 'Very fast delivery, cheap, and follows instructions.', who: 'A printing customer.', said: 'Penghantaran sangat laju, murah dan mengikuti arahan.' },
  { id: 'video', text: 'Very fast service, follows instructions, very friendly. 10/10 would recommend.', who: 'A video editing customer.' },
  { id: 'photo', text: 'Very cheap prices for services and very fast delivery. Would recommend!', who: 'A photo editing customer.' },
  { id: 'laptop', text: "Crazyyyy. It's OK now? No more lag?", who: 'A laptop customer.', said: 'Ok juga? no lag2 sdh?' },
];
