//To Proivide Test Data & Objects / Elelments related to whole application
import {Page} from '@playwright/test';
export class global {
    constructor(public page : Page) {
        this.page = page;
    }
 //**************************Test Data */ 
 public url : string      = "https://ctcorphyd.com/SureshIT/login.php";
 public username : string = "sureshit";
 public password : string = "sureshit";
 public empfirstname : string = "Suresh";
 public emplastname : string = "Ameerpet";

 //********************Objects / Elements */  
 public textbox_loginname : string = "//input[@name='txtUserName']";
 public textbox_password : string  = "//input[@name='txtPassword']";
 public button_login : string      = "//input[@value='Login']";
 public link_logout : string       = "//a[text()='Logout']";
 public frame_empInfo : string     = "//iframe[@id='rightMenu']";
 public button_add : string        = "//input[@value='Add']";
 public textbox_empfirstname : string = "//input[@name='txtEmpFirstName']";
 public textbox_emplastname : string  = "//input[@name='txtEmpLastName']";
 public button_save : string          = "//input[@value='Save']";

}