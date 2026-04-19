class CuraPage {
  visit() {
    cy.visit("https://katalon-demo-cura.herokuapp.com/");
  }

  clickMakeAppointment() {
    cy.contains("Make Appointment").click();
  }

  login() {
    cy.get("#txt-username").type("John Doe");
    cy.get("#txt-password").type("ThisIsNotAPassword");
    cy.get("#btn-login").click();
  }

  selectFacility(facility) {
    cy.get("#combo_facility").select(facility);
  }

  checkReadmission() {
    cy.get("#chk_hospotal_readmission").check();
  }

  selectMedicaid() {
    cy.get("#radio_program_medicaid").check();
  }

  setDate(day) {
    cy.get("#txt_visit_date").type(day);
    cy.get("#txt_visit_date").type("{esc}");
  }

  setComment(comment) {
    cy.get("#txt_comment").type(comment);
  }

  bookAppointment() {
    cy.get("#btn-book-appointment").click();
  }

  clickMenuIcon() {
    cy.get("#menu-toggle").click();
  }

  clickHistory() {
    cy.contains("History").click();
  }
}

export default CuraPage;