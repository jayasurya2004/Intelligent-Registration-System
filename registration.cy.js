describe('Registration Form - Automation Testing', () => {
  
  beforeEach(() => {
    // Visit the registration form before each test
    cy.visit('/index.html');
  });

  // FLOW A: NEGATIVE SCENARIO - Missing Last Name
  it('Flow A - Negative Scenario: Should validate missing Last Name', () => {
    // Print URL and Title
    cy.url().then((url) => {
      cy.log('Current URL: ' + url);
    });
    
    cy.title().then((title) => {
      cy.log('Page Title: ' + title);
    });

    // Fill First Name
    cy.get('#firstName').type('Venkatesh');
    
    // Fill Email
    cy.get('#email').type('test@gmail.com');
    
    // Skip Last Name intentionally
    
    // Fill Phone
    cy.get('#phone').type('+919876543210');
    
    // Select Gender
    cy.get('input[name="gender"][value="Male"]').check({ force: true });
    
    // Fill Password
    cy.get('#password').type('Test@123');
    
    // Fill Confirm Password
    cy.get('#confirmPassword').type('Test@123');
    
    // Accept Terms
    cy.get('#terms').check({ force: true });
    
    // Attempt to Submit
    cy.get('#submitBtn').click();
    
    // Validate Error Message for Last Name
    cy.get('#lastNameError').should('contain', 'Last Name required');
    
    // Take Screenshot
    cy.screenshot('flow-a-error-state');
    
    cy.log('Flow A Completed: Error validation successful');
  });

  // FLOW B: POSITIVE SCENARIO - Complete Form Submission
  it('Flow B - Positive Scenario: Should submit form successfully', () => {
    // Print URL and Title
    cy.url().then((url) => {
      cy.log('Current URL: ' + url);
    });
    
    cy.title().then((title) => {
      cy.log('Page Title: ' + title);
    });

    // Fill All Required Fields
    cy.get('#firstName').type('Venkatesh');
    cy.get('#lastName').type('Kattamuri');
    cy.get('#email').type('venkatesh.kattamuri@example.com');
    cy.get('#phone').type('+919876543210');
    cy.get('#age').type('21');
    
    // Select Gender
    cy.get('input[name="gender"][value="Male"]').check({ force: true });
    
    // Fill Address
    cy.get('#address').type('123, MG Road, Bangalore');
    
    // Select Country, State, City
    cy.get('#country').select('India');
    cy.wait(500);
    cy.get('#state').select('Karnataka');
    cy.wait(500);
    cy.get('#city').select('Bangalore');
    
    // Fill Password - matching
    cy.get('#password').type('Test@123');
    cy.get('#confirmPassword').type('Test@123');
    
    // Validate Password Match (no error)
    cy.get('#passwordError').should('be.empty');
    
    // Accept Terms & Conditions
    cy.get('#terms').check({ force: true });
    
    // Verify submit button is enabled
    cy.get('#submitBtn').should('not.be.disabled');
    
    // Submit Form
    cy.get('#submitBtn').click();
    
    // Validate Success Message
    cy.get('#successMessage', { timeout: 2000 }).should('contain', 'Registration Successful');
    
    // Take Screenshot
    cy.screenshot('flow-b-success-state');
    
    // Validate Form Reset
    cy.wait(1500);
    cy.get('#firstName').should('have.value', '');
    cy.get('#lastName').should('have.value', '');
    cy.get('#email').should('have.value', '');
    
    cy.log('Flow B Completed: Form submitted and reset successfully');
  });

  // FLOW C: LOGIC VALIDATION - Dropdowns, Password Strength, Submit State
  it('Flow C - Logic Validation: Country→State→City Cascade', () => {
    cy.log('Testing Country → State → City Dropdown Logic');
    
    // Initially State and City should be disabled
    cy.get('#state').should('be.disabled');
    cy.get('#city').should('be.disabled');
    
    // Select Country
    cy.get('#country').select('India');
    
    // State should be enabled now
    cy.get('#state').should('not.be.disabled');
    
    // City should still be disabled
    cy.get('#city').should('be.disabled');
    
    // Select State
    cy.get('#state').select('Karnataka');
    
    // City should be enabled now
    cy.get('#city').should('not.be.disabled');
    
    // Verify cities are loaded
    cy.get('#city option').should('have.length.greaterThan', 1);
    
    // Take Screenshot
    cy.screenshot('flow-c-dropdown-cascade');
    
    cy.log('Dropdown cascade working correctly');
  });

  it('Flow C - Logic Validation: Password Strength Indicator', () => {
    cy.log('Testing Password Strength Logic');
    
    // Test Weak Password
    cy.get('#password').type('abc');
    cy.get('#strength').should('contain', 'Weak');
    cy.get('#strength').should('have.css', 'color', 'rgb(231, 76, 60)'); // Red color
    
    // Test Medium Password
    cy.get('#password').clear().type('Test123');
    cy.get('#strength').should('contain', 'Medium');
    cy.get('#strength').should('have.css', 'color', 'rgb(243, 156, 18)'); // Orange color
    
    // Test Strong Password
    cy.get('#password').clear().type('Test@123');
    cy.get('#strength').should('contain', 'Strong');
    cy.get('#strength').should('have.css', 'color', 'rgb(39, 174, 96)'); // Green color
    
    // Take Screenshot
    cy.screenshot('flow-c-password-strength');
    
    cy.log('Password strength indicator working correctly');
  });

  it('Flow C - Logic Validation: Wrong Confirm Password', () => {
    cy.log('Testing Password Mismatch Validation');
    
    // Fill form partially
    cy.get('#firstName').type('Test');
    cy.get('#lastName').type('User');
    cy.get('#email').type('test@example.com');
    cy.get('#phone').type('+919876543210');
    cy.get('input[name="gender"][value="Male"]').check({ force: true });
    
    // Enter different passwords
    cy.get('#password').type('Test@123');
    cy.get('#confirmPassword').type('Different@123');
    
    // Accept terms
    cy.get('#terms').check({ force: true });
    
    // Trigger validation by typing in another field
    cy.get('#firstName').click();
    
    // Should show password mismatch error
    cy.get('#passwordError').should('contain', 'do not match');
    
    // Submit button should be disabled
    cy.get('#submitBtn').should('be.disabled');
    
    // Take Screenshot
    cy.screenshot('flow-c-password-mismatch');
    
    cy.log('Password mismatch validation working correctly');
  });

  it('Flow C - Logic Validation: Submit Button Disabled State', () => {
    cy.log('Testing Submit Button Enable/Disable Logic');
    
    // Initially submit button should be disabled
    cy.get('#submitBtn').should('be.disabled');
    cy.get('#submitBtn').should('not.have.class', 'enabled');
    
    // Fill only some fields
    cy.get('#firstName').type('Test');
    cy.get('#lastName').type('User');
    
    // Button should still be disabled (missing required fields)
    cy.get('#submitBtn').should('be.disabled');
    
    // Fill all required fields
    cy.get('#email').type('test@example.com');
    cy.get('#phone').type('+919876543210');
    cy.get('input[name="gender"][value="Female"]').check({ force: true });
    cy.get('#password').type('Test@123');
    cy.get('#confirmPassword').type('Test@123');
    cy.get('#terms').check({ force: true });
    
    // Now button should be enabled
    cy.get('#submitBtn').should('not.be.disabled');
    cy.get('#submitBtn').should('have.class', 'enabled');
    
    // Take Screenshot
    cy.screenshot('flow-c-submit-enabled');
    
    cy.log('Submit button state logic working correctly');
  });

  // Additional Edge Cases
  it('Additional Test: Disposable Email Validation', () => {
    cy.get('#firstName').type('Test');
    cy.get('#lastName').type('User');
    cy.get('#email').type('test@tempmail.com');
    cy.get('#phone').type('+919876543210');
    cy.get('input[name="gender"][value="Male"]').check({ force: true });
    cy.get('#password').type('Test@123');
    cy.get('#confirmPassword').type('Test@123');
    cy.get('#terms').check({ force: true });
    
    // Trigger validation
    cy.get('#firstName').click();
    
    // Should show disposable email error
    cy.get('#emailError').should('contain', 'disposable');
    
    cy.screenshot('disposable-email-error');
  });

  it('Additional Test: All States and Cities for India', () => {
    cy.get('#country').select('India');
    
    // Check multiple states
    const statesToTest = ['Karnataka', 'Maharashtra', 'Tamil Nadu', 'Delhi'];
    
    statesToTest.forEach((state) => {
      cy.get('#state').select(state);
      cy.get('#city').should('not.be.disabled');
      cy.get('#city option').should('have.length.greaterThan', 1);
      cy.log(`${state} - Cities loaded successfully`);
    });
    
    cy.screenshot('india-states-validation');
  });
});
