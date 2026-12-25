import { test, expect } from '@playwright/test';

test.describe('To Verify PlaywrightAutomation Website - Week3', ()=>{

    test.beforeEach(async({page})=>{

//Step1: Launch the login page
await page.goto("https://www.playwrightautomation.com/login.html")
} );


  // TC01: Verify PlaywrightAutomation login functionality page
  test ('Verify PlaywrightAutomation login functionality', async ({page}) => {
await page.locator("#username").fill("student") // using ID
//await page.getByRole("textbox").fill("student") // using getByRole
//await page.locator ('//input[@id="username"]').fill("student")
await page.locator("//input[@id='password']").fill("Password123")
await page.locator("//button[@id='loginSubmitBtn']").click()

console.log ("Website logged in successfully")

  
});
// TC02: Verify Remember Me checkbox
////input[@id="rememberMe"]

test ('Verify Remember me and Forgot password link', async({page})=> {
await page.locator("#rememberMe").check();

        await expect(page.locator("#rememberMe")).toBeChecked();
        await expect(page.locator ("#forgotPasswordLink")).toBeVisible();

    

console.log ("remember me checkbox checked")
console.log ("Forgot Password Link is visible")


});

test('To verify Invalid Login', async({page}) => {
    await page.locator("#username").fill("students") // using ID
    await page.locator("//input[@id='password']").fill("Password1234")
    await page.locator("//button[@id='loginSubmitBtn']").click()

    const errorMsg = page.locator('//*[@id="loginFailureBanner"]/div/div/p[2]');

    await expect(errorMsg).toBeVisible();
    await expect(errorMsg).toHaveText("Username or password is incorrect. Please try again."  );
    console.log ("Error msg verified successfully")


});

});
