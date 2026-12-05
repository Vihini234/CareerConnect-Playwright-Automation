
class SavedJobsPage {
  constructor(page) {
    this.page = page;

    this.savedJobsLink = page.getByRole("link", {
      name: "Saved Jobs"
    });

    this.savedJobsHeading = page.getByRole("heading", {
      name: "Saved opportunities"
    });

    this.emptyState = page.getByRole("heading", {
      name: "No opportunities found yet"
    });

    this.jobCards = page.getByRole("article");
  }

  // Returns the saved jobs API response that the page renders
  async open() {
    const savedJobsResponse = this.page.waitForResponse(response =>
      response.url().endsWith("/jobs/saved") &&
      response.request().method() === "GET"
    );

    await this.savedJobsLink.click();

    return savedJobsResponse;
  }

  async verifySavedJobsPage() {
    await this.savedJobsHeading.waitFor({
      state: "visible"
    });
  }

  jobCard(title) {
    return this.jobCards.filter({
      has: this.page.getByRole("heading", { name: title, exact: true })
    });
  }
}

export default SavedJobsPage;
