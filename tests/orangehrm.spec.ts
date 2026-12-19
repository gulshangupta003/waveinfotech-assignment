import { expect, test } from "../src/fixtures/pages.fixtures";
import * as testdata from "./../test-data/testdata.json";

test("Verify Software Engineer option is present in the performance page dropdown", async ({ page, loginPage, performancePage }) => {
  const username: string = testdata.user.username;
  const password: string = testdata.user.password;

  await loginPage.goto();
  await loginPage.login(username, password);
  await expect(page).toHaveURL(/dashboard/);

  await performancePage.goto();
  await expect(page).toHaveURL(/performance/);

  await performancePage.clickJobTitleDropdown();
  const options = await performancePage.getDropdownOptions();

  const jobTitle = "Software Engineer";
  const index = options.indexOf(jobTitle);
  expect(index).toBeGreaterThan(-1);

  await performancePage.header.logout();
  await expect(page).toHaveURL(/login/);
});