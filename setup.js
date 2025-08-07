#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function setupConfig() {
  console.log('🚀 Portfolio Backend Setup');
  console.log('==========================\n');

  try {
    // Check if config.env already exists
    const configPath = path.join(__dirname, 'config.env');
    if (fs.existsSync(configPath)) {
      const overwrite = await question('⚠️  config.env already exists. Do you want to overwrite it? (y/N): ');
      if (overwrite.toLowerCase() !== 'y' && overwrite.toLowerCase() !== 'yes') {
        console.log('❌ Setup cancelled. Existing config.env preserved.');
        rl.close();
        return;
      }
    }

    console.log('📋 Please provide the following information:\n');

    // Server Configuration
    const port = await question('🌐 Server Port (default: 5000): ') || '5000';
    const nodeEnv = await question('🌍 Environment (development/production, default: development): ') || 'development';

    console.log('\n🗄️  MySQL Database Configuration:');
    const dbHost = await question('   Database Host (default: localhost): ') || 'localhost';
    const dbPort = await question('   Database Port (default: 3306): ') || '3306';
    const dbName = await question('   Database Name (default: portfolio_db): ') || 'portfolio_db';
    const dbUser = await question('   Database Username (default: root): ') || 'root';
    const dbPassword = await question('   Database Password: ');

    if (!dbPassword) {
      console.log('❌ Database password is required!');
      rl.close();
      return;
    }

    console.log('\n📧 Email Configuration (Gmail):');
    const emailUser = await question('   Gmail Address: ');
    const emailPass = await question('   Gmail App Password: ');

    if (!emailUser || !emailPass) {
      console.log('❌ Email configuration is required!');
      rl.close();
      return;
    }

    console.log('\n🔐 Security Configuration:');
    const jwtSecret = await question('   JWT Secret (default: auto-generated): ') || 
      Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

    // Generate config content
    const configContent = `# Server Configuration
PORT=${port}
NODE_ENV=${nodeEnv}

# MySQL Database Configuration
DB_HOST=${dbHost}
DB_PORT=${dbPort}
DB_NAME=${dbName}
DB_USER=${dbUser}
DB_PASSWORD=${dbPassword}
DB_DIALECT=mysql

# Email Configuration (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=${emailUser}
EMAIL_PASS=${emailPass}
EMAIL_FROM=${emailUser}

# JWT Configuration
JWT_SECRET=${jwtSecret}
JWT_EXPIRE=30d

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
`;

    // Write config file
    fs.writeFileSync(configPath, configContent);

    console.log('\n✅ Configuration file created successfully!');
    console.log('\n📝 Next Steps:');
    console.log('1. Install dependencies: npm install');
    console.log('2. Create MySQL database: CREATE DATABASE portfolio_db;');
    console.log('3. Start the server: npm run dev');
    console.log('\n🔗 API will be available at: http://localhost:' + port + '/api');
    console.log('💚 Health check: http://localhost:' + port + '/api/health');

  } catch (error) {
    console.error('❌ Error during setup:', error.message);
  } finally {
    rl.close();
  }
}

// Run setup
setupConfig(); 