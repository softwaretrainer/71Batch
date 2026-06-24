//To Provide all Re-usable Functions / Methods[User-Defined] related to whole application
import {global} from './Global';
export class general extends global {
async openApplication() {
await this.page.goto(this.url);
console.log("Application Opened");
}
async login() {
await this.page.locator(this.textbox_loginname).fill(this.username);
await this.page.locator(this.textbox_password).fill(this.password);
await this.page.locator(this.button_login).click();
console.log("Login completed");
}
async invalidLogin() {
await this.page.locator(this.textbox_loginname).fill(this.username);
await this.page.locator(this.textbox_password).fill(this.password);
await this.page.locator(this.button_login).click();
console.log("Invalid login attempt completed");
}
async logout() {
await this.page.locator(this.link_logout).click();
console.log("Logout completed");
}
async waitStatement() {
    await this.page.waitForTimeout(3000); // Wait for 3 seconds
}
async addNewEmployee() {
    //Enter into frame
    const frame = this.page.frameLocator(this.frame_empInfo);
    //click on Add button
    await frame.locator(this.button_add).click();
    console.log("Clicked on Add button");
//ENter first name & last name
    await frame.locator(this.textbox_empfirstname).fill(this.empfirstname);
    await frame.locator(this.textbox_emplastname).fill(this.emplastname);
    console.log("First name & Last name entered");
    //Click on save button
    await frame.locator(this.button_save).click();
    console.log("Clicked on Save button");
}
}