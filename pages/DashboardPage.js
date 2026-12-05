
class DashboardPage {
  constructor(page) {
    this.page = page;

    // The login screen heading is "Welcome back"; the dashboard heading
    // is "Welcome back, <first name>!", so match on the comma.
    this.welcomeHeading = page.getByRole("heading", {
      name: /Welcome back,/
    });
  }

  async goto() {
    await this.page.goto("/");
  }

  async verifyDashboard() {
    await this.welcomeHeading.waitFor({
      state: "visible"
    });
  }
}

export default DashboardPage;
