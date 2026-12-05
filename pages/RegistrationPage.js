import LoginPage from "./LoginPage.js";

class RegistrationPage {
  constructor(page) {
    this.page = page;

    this.registrationHeading = page.getByRole("heading", {
      name: /Create your account/i
    });

    this.fullNameInput = page.getByLabel("Full name");
    this.accountTypeSelect = page.getByLabel("Account type");
    this.emailInput = page.getByLabel("Email address");
    this.passwordInput = page.getByLabel("Password");

    this.registerButton = page.getByRole("button", {
      name: "Create account"
    });
  }

  async open() {
    const loginPage = new LoginPage(this.page);

    await loginPage.goto();
    await loginPage.openRegistration();
  }

  async register(fullName, accountType, email, password) {
    await this.fullNameInput.fill(fullName);
    await this.accountTypeSelect.selectOption({
      label: accountType
    });
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.registerButton.click();
  }
}

export default RegistrationPage;
