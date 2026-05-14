import {expect} from '@playwright/test';
//import { LoginPage } from '../pages/LoginPage';
import {test} from '../pages/fixtures/OrangeHRMFixtures';
import CommonUtil from '../utils/common-util';

test('Login Test', async ({ page, loginPage }) => {

    // console.log(process.env.BASE_URL);
    // console.log(process.env.USER_NAME);
    // console.log(process.env.PASS_WORD);
    //const commonUtil = new CommonUtil();
    // const encryptedUsername = commonUtil.encyptData(process.env.USER_NAME!);
    // const encryptedPassword = commonUtil.encyptData(process.env.PASS_WORD!);
    // console.log("Encrypted Username: " + encryptedUsername);
    // console.log("Encrypted Password: " + encryptedPassword);
   // const loginPage = new LoginPage(page);
    // await loginPage.launchURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    // await loginPage.login('Admin', 'admin123');
    // await loginPage.verifyLoginSuccess();

    // const decryptedUsername = commonUtil.decryptData(process.env.USER_NAME!);
    // const decryptedPassword = commonUtil.decryptData(process.env.PASS_WORD!);
    // console.log("Decrypted Username: " + decryptedUsername);
    // console.log("Decrypted Password: " + decryptedPassword);
       await loginPage.launchURL(process.env.BASE_URL!);
    // await loginPage.login(decryptedUsername, decryptedPassword);
  
    await loginPage.verifyLoginSuccess();
});