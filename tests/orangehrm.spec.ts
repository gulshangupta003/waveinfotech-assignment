import { expect, test } from "../src/fixtures/pages.fixtures";

test("Verify Software Engineer option is present in the performance page dropdown", async ({ page, loginPage, performancePage, request }) => {
  await loginPage.goto();
  const username: string = await loginPage.getUsername();
  const password: string = await loginPage.getPassword();

  await loginPage.login(username, password);
  await expect(page).toHaveURL(/dashboard/);

  await performancePage.goto();
  await expect(page).toHaveURL(/performance/);

  await performancePage.clickJobTitleDropdown();
  const options = await performancePage.getDropdownOptions();

  const jobTitle = "Software Engineer";
  const index: number = options.indexOf(jobTitle);

  expect(index, `${jobTitle} is not avaialble in the job dropdown`).toBeGreaterThan(-1);

  await performancePage.header.logout();
  await expect(page).toHaveURL(/login/);
});