
class ApplicationsPage {
  constructor(page) {
    this.page = page;

    this.applicationsLink = page.getByRole("link", {
      name: "My Applications"
    });

    this.applicationsHeading = page.getByRole("heading", {
      name: "My applications"
    });

    this.applicationsTable = page.getByRole("table");

    this.emptyMessage = page.getByText(
      "You haven't submitted any applications yet."
    );
  }

  async open() {
    await this.applicationsLink.click();
  }

  async verifyApplicationsPage() {
    await this.applicationsHeading.waitFor({
      state: "visible"
    });

    await this.applicationsTable.waitFor({
      state: "visible"
    });
  }

  applicationRow(title) {
    return this.applicationsTable.getByRole("row").filter({
      has: this.page.getByRole("cell", { name: title, exact: true })
    });
  }
}

export default ApplicationsPage;
