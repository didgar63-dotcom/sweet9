const fs = require('fs');
const path = require('path');
const envPath = path.join(process.cwd(), '.env.example');
if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, `# Example envs for Golbano
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_ADMIN_HINT=admin
`);
}
console.log("Postinstall: .env.example ensured.");
