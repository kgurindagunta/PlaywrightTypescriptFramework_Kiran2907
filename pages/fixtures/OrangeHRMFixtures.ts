import {test as base} from '@playwright/test';
import { LoginPage } from '../LoginPage';

type OrangeHRMFixtures = {
    loginPage: LoginPage;
};

export const test = base.extend<OrangeHRMFixtures>({
    loginPage:async({page},use)=>{
        const loginPage = new LoginPage(page);
        await use(loginPage);
    }
    
})