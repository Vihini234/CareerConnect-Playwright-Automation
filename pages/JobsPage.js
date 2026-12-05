
class JobsPage {
  constructor(page) {
    this.page = page;

    this.discoverJobsLink = page.getByRole("link", {
      name: "Discover Jobs"
    });

    this.jobsHeading = page.getByRole("heading", {
      name: "Discover internships"
    });

    this.searchInput = page.getByLabel("Search jobs");
    this.categoryFilter = page.getByLabel("Category filter");

    this.searchButton = page.getByRole("button", {
      name: "Search Jobs"
    });

    this.jobCards = page.getByRole("article");
  }

  async open() {
    await this.discoverJobsLink.click();
  }

  async verifyJobsPage() {
    await this.jobsHeading.waitFor({
      state: "visible"
    });
  }

  async search(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  jobCard(title) {
    return this.jobCards.filter({
      has: this.page.getByRole("heading", { name: title, exact: true })
    });
  }

  statusMessage(title) {
    return this.jobCard(title).getByRole("status");
  }

  async saveJob(title) {
    await this.jobCard(title)
      .getByRole("button", { name: "Save opportunity" })
      .click();
  }

  // The app asks for an optional cover note with window.prompt()
  async applyToJob(title, coverNote = "") {
    this.page.once("dialog", dialog => dialog.accept(coverNote));

    await this.jobCard(title)
      .getByRole("button", { name: /Apply now/ })
      .click();
  }
}

export default JobsPage;
