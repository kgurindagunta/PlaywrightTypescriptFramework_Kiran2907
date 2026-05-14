import {expect, test} from '@playwright/test'

import postBody from '../../testData/POST_APIRequest.json'
//import { json } from 'node:stream/consumers'

test.use({
    baseURL: process.env.BASE_API_URL
})

test('create request', async({request})=>{

    const response = await request.post('/booking', {data:postBody})
    const jsonResponse = await response.json()
    console.log('Response:' +JSON.stringify(jsonResponse,null,2))

    expect(response.statusText()).toBe('OK');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    expect(jsonResponse.booking).toHaveProperty('firstname','Kiran')
        expect(jsonResponse.booking).toHaveProperty('lastname','Gurindagunta')

        //expect(jsonResponse.booking).toHaveText('lastname')




})