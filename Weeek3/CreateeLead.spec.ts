import{test,expect} from "@playwright/test";
test('Verify create lead', async({page})=>{

await page.goto("https://leaftaps.com/opentaps/control/login")    
await page.locator('//input[@id="username"]').fill('democsr')
await page.locator('//input[@id="password"]').fill('crmsfa')
await page.locator('//input[@class="decorativeSubmit"]').click()
//await page.locator('//input[@text= "CRM/SFA"]').click()
await page.getByText("CRM/SFA").click();

//click Lead tab
//await page.locator('//a[text()="Leads"]').click()

await page.getByText("Leads", {exact: true}).click()
//click create Lead
await page.getByRole("link",{name: "Create Lead" }).click()

//await page.locator('//a[text()="Create Lead"]').click()
//enter company name
await page.locator('//input[@id="createLeadForm_companyName"]').fill("Mycompany")

await page.locator('//input[@id="createLeadForm_firstName"]').fill("XYZ")

await page.locator('//input[@id="createLeadForm_lastName"]').fill("ABC")
await page.locator("[name='submitButton']").click()
await page.waitForTimeout(5000)


})
