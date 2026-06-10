const crypto = require('crypto');

function getSalt() {
    if(!process.env.SALT) {
        throw new Error('SALT is not set in environment variables');
    }
    
    const salt = Buffer.from(process.env.SALT.trim(), 'hex');
    if(salt.length !== 16) {
        throw new Error('SALT must be 16 bytes (32 hex characters)');
    }
    return salt;
}

function hashPassword(password) {
    const salt = getSalt();
    return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyPassword(password, stored) {
    const salt = getSalt();
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    return hash === stored;
}

module.exports = { hashPassword, verifyPassword };