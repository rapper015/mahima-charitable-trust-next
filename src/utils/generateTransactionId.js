export function generateTransactionId() {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const randomChar = alphabet[Math.floor(Math.random() * alphabet.length)];

    const timestamp = Date.now();

    const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();

    return `KGM-${randomChar}${timestamp}-${randomSuffix}`;
}
