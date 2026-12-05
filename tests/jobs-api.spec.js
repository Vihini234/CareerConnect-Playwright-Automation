
import { test, expect } from "@playwright/test";
import { API_URL } from "../utils/config.js";

const baseURL = `${API_URL}/jobs`;

test.describe("Jobs API Tests", () => {

  test("Should retrieve all available jobs", async ({ request }) => {

    const response = await request.get(baseURL);

    expect(response.status()).toBe(200);

    const jobs = await response.json();

    expect(Array.isArray(jobs)).toBe(true);
    expect(jobs.length).toBeGreaterThan(0);

    expect(jobs[0]).toHaveProperty("title");
    expect(jobs[0]).toHaveProperty("company_name");

  });

  test("Should search jobs by keyword", async ({ request }) => {

    const response = await request.get(baseURL, {
      params: {
        search: "QA"
      }
    });

    expect(response.status()).toBe(200);

    const jobs = await response.json();

    expect(Array.isArray(jobs)).toBe(true);
    expect(jobs.length).toBeGreaterThan(0);

    // The API matches the keyword against title, company_name and description
    for (const job of jobs) {
      const searchableText =
        `${job.title} ${job.company_name} ${job.description}`.toLowerCase();

      expect(searchableText).toContain("qa");
    }

  });

  test("Should filter jobs by category", async ({ request }) => {

    const response = await request.get(baseURL, {
      params: {
        category: "IT Support"
      }
    });

    expect(response.status()).toBe(200);

    const jobs = await response.json();

    expect(Array.isArray(jobs)).toBe(true);
    expect(jobs.length).toBeGreaterThan(0);

    for (const job of jobs) {
      expect(job.category).toBe("IT Support");
    }

  });

});
