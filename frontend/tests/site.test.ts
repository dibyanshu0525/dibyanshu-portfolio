import { describe, test } from "node:test";
import assert from "node:assert";
import { PROJECTS_DATA } from "../src/content/projects/data";
import { siteConfig } from "../src/config/site";

describe("Portfolio Frontend Data Verification", () => {
  test("siteConfig contains Dibyanshu's profile information", () => {
    assert.strictEqual(siteConfig.name, "Dibyanshu Sharma");
    assert.strictEqual(siteConfig.email, "dibyanshusharma16@gmail.com");
    assert.ok(siteConfig.currentRole.includes("Deloitte"));
    assert.strictEqual(siteConfig.certifications.length, 4);
  });

  test("PROJECTS_DATA contains DataPilot with full enterprise documentation", () => {
    const dataPilot = PROJECTS_DATA.find((p) => p.slug === "datapilot-ai-conversational-bi");
    assert.ok(dataPilot, "DataPilot project should exist");
    assert.ok(dataPilot.enterpriseDoc, "DataPilot should have enterpriseDoc");
    assert.ok(dataPilot.enterpriseDoc.executiveSummary.vision.length > 0);
    assert.ok(dataPilot.enterpriseDoc.targetAudience.length >= 4);
    assert.ok(dataPilot.enterpriseDoc.securityCompliance.authentication.length >= 3);
  });

  test("PROJECTS_DATA contains NRM India project", () => {
    const slugs = PROJECTS_DATA.map((p) => p.slug);
    assert.ok(slugs.includes("nrm-india-revenue-management"));
  });
});
