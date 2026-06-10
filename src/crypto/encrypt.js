const crypto = require('crypto');
const { env } = require('process');

const algo = 'aes-256-cbc';

function getKey() {
    if(!process.env.CRYPTO_KEY) {
        throw new Error('CRYPTO_KEY is not set in environment variables');
    }
    
    const key = Buffer.from(process.env.CRYPTO_KEY.trim(), 'hex');
    if(key.length !== 32) {
        throw new Error('CRYPTO_KEY must be 32 bytes (64 hex characters)');
    }
    return key;
}

function encrypt(text) {
    const iv = Buffer.from(env.IV.trim(), 'hex');
    const cipher = crypto.createCipheriv(algo, getKey(), iv);
    let encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
    return iv.toString('hex') + ':' + encrypted.toString('hex');
}

function decrypt(data, key = getKey()) {
    if (!data) return '';
    const [ivHex, encHex] = data.split(':');
    
    const decipher = crypto.createDecipheriv(algo, key, Buffer.from(ivHex, 'hex'));
    return Buffer.concat([
        decipher.update(Buffer.from(encHex, 'hex')), 
        decipher.final()
    ]).toString('utf8');
}

module.exports = { encrypt, decrypt };