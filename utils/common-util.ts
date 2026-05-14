import cryptoJS from 'crypto-js';

export default class CommonUtil {

    private encryptionKey: string;

    constructor() {
        this.encryptionKey = process.env.ENCRYPTION_KEY? process.env.ENCRYPTION_KEY : 'default_encryption_key';
    }
    
    public encyptData(data:string){
        return cryptoJS.AES.encrypt(data, this.encryptionKey).toString();
    }

    public decryptData(encryptedData:string){
        const bytes = cryptoJS.AES.decrypt(encryptedData, this.encryptionKey);
        return bytes.toString(cryptoJS.enc.Utf8);
    }
}