import dotenv from 'dotenv';

dotenv.config({ quiet: true });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env and fill it in, or set it in your shell or CI secrets.`
    );
  }
  return value;
}

export const creds = {
  // Same email on every site
  get email(): string { return required('APP_EMAIL'); },
  // rahulshettyacademy.com/client
  get clientPassword(): string { return required('CLIENT_PASSWORD'); },
  // eventhub.rahulshettyacademy.com
  get eventhubPassword(): string { return required('EVENTHUB_PASSWORD'); },
};