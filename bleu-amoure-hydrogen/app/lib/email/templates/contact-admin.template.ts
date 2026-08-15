interface Input {
    name: string;
    email: string;
    subject: string;
    message: string;
  }
  
  export function buildContactAdminEmail(
    input: Input,
  ) {
    return `
      <h2>New Contact Form Submission</h2>
  
      <p>
        <strong>Name:</strong>
        ${input.name}
      </p>
  
      <p>
        <strong>Email:</strong>
        ${input.email}
      </p>
  
      <p>
        <strong>Subject:</strong>
        ${input.subject}
      </p>
  
      <hr />
  
      <p>
        ${input.message}
      </p>
    `;
  }