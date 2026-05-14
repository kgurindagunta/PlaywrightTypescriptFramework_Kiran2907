import {expect} from '@playwright/test';
//import { LoginPage } from '../pages/LoginPage';
import {test} from '../pages/fixtures/OrangeHRMFixtures';
import CommonUtil from '../utils/common-util';

test('browserSetup',async({page,loginPage})=>{

    const util = new CommonUtil()

    const decryptedUsername=util.decryptData(process.env.USER_NAME!)
    const decryptedPassword =util.decryptData(process.env.PASS_WORD!)

    console.log("Decrypted Username: " + decryptedUsername);
    console.log("Decrypted Password: " + decryptedPassword);
    await loginPage.launchURL(process.env.BASE_URL!);
    await loginPage.login(decryptedUsername, decryptedPassword);
    await page.context().storageState({path: "./storageState.json"})


})