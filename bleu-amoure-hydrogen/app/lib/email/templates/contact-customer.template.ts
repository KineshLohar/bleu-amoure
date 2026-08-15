interface Input {
    name: string;
  }
  
  export function buildContactCustomerEmail(
    input: Input,
  ) {
    return `
      <h2>
        Thank you for reaching out.
      </h2>
  
      <p>
        Hi ${input.name},
      </p>
  
      <p>
        We've received your message and will reply within one business day.
      </p>
  
      <p>
        — Bleu Amoure
      </p>
    `;
  }