import { expect, Page } from "@playwright/test";
//import { LoginPage } from '../pages/LoginPage';
import { test } from "../pages/fixtures/OrangeHRMFixtures";
import CommonUtil from "../utils/common-util";

import testData from "../testData/loginData.json";

//test.beforeEach()

testData.loginData.forEach((data) => {

    let decryptedUsername:string;
    let decryptedPassword:string;
   // let page1:Page;



    test.beforeEach(`testdata ${data.test}`, async ({ loginPage }) =>{
    console.log(data.uname);
    console.log(data.pass);
    const common = new CommonUtil();
    decryptedUsername = common.decryptData(process.env.USER_NAME!);
    decryptedPassword = common.decryptData(process.env.PASS_WORD!);
    console.log("Decrypted Username: " + decryptedUsername);
    console.log("Decrypted Password: " + decryptedPassword);
    await loginPage.launchURL(process.env.BASE_URL!);

    })

    test.afterEach(`testdata ${data.test}`, async ({page}) =>{

        await page.waitForTimeout(5000)
        console.log("after each is done executing")

    })

  test(`testdata ${data.test}`, async ({ loginPage }) => {
    
    await loginPage.login(decryptedUsername, decryptedPassword);
    await loginPage.verifyLoginSuccess();
    
   // page.waitFor({state:'visible',timeout:6000})
  });
});