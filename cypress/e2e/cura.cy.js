import CuraPage from "../support/pageObjects/CuraPage";

describe("CURA Healthcare Tests", () => {
  const page = new CuraPage();

  it("Scenario 1 - Make an Appointment", () => {
    page.visit();
    page.clickMakeAppointment();
    page.login();

    page.selectFacility("Seoul CURA Healthcare Center");
    page.checkReadmission();
    page.selectMedicaid();
    page.setDate("30/12/2024");
    page.setComment("CURA Healthcare Service");
    page.bookAppointment();

    // Validations
    cy.contains("Seoul CURA Healthcare Center");
    cy.contains("Yes");
    cy.contains("Medicaid");
    cy.contains("30/12/2024");
    cy.contains("CURA Healthcare Service");
  });

  it("Scenario 2 - Appointment history empty", () => {
    page.visit();
    page.clickMakeAppointment();
    page.login();

    page.clickMenuIcon();
    cy.get("#sidebar-wrapper").should("have.class", "active");

    page.clickHistory();
    cy.contains("No appointment");
  });
});