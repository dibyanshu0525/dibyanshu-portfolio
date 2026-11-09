import { PROJECTS_DATA } from "../src/content/projects/data";
import { siteConfig } from "../src/config/site";

describe("Portfolio Frontend Data Verification", () => {
  test("siteConfig contains Dibyanshu's profile information", () => {
    expect(siteConfig.name).toBe("Dibyanshu Sharma");
    expect(siteConfig.email).toBe("dibyanshusharma16@gmail.com");
    expect(siteConfig.currentRole).toContain("Deloitte");
    expect(siteConfig.certifications.length).toBe(4);
  });

  test("PROJECTS_DATA contains DataPilot and NRM projects", () => {
    const slugs = PROJECTS_DATA.map((p) => p.slug);
    expect(slugs).toContain("datapilot-ai-conversational-bi");
    expect(slugs).toContain("nrm-india-revenue-management");
  });
});
