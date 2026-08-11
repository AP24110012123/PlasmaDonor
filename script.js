const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('Starting Plasma Donor Management System...');

// Helper function to run commands
const runCommand = (command, args, cwd, prefix) => {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: cwd,
      shell: true,
      stdio: 'pipe'
    });

    child.stdout.on('data', (data) => {
      console.log(`[${prefix}] ${data.toString().trim()}`);
    });

    child.stderr.on('data', (data) => {
      console.error(`[${prefix} ERROR] ${data.toString().trim()}`);
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Process exited with code ${code}`));
      }
    });
  });
};

const checkAndInstallDependencies = async (dir, prefix) => {
  if (!fs.existsSync(path.join(dir, 'node_modules'))) {
    console.log(`[${prefix}] node_modules not found. Installing dependencies...`);
    await runCommand('npm', ['install'], dir, prefix);
    console.log(`[${prefix}] Dependencies installed successfully.`);
  }
};

const startApp = async () => {
  try {
    const backendDir = path.join(__dirname, 'backend');
    const frontendDir = path.join(__dirname, 'frontend');

    // 1. Install dependencies if they don't exist
    await checkAndInstallDependencies(backendDir, 'BACKEND');
    await checkAndInstallDependencies(frontendDir, 'FRONTEND');

    console.log('\n--- Starting Servers ---\n');

    // 2. Start both servers concurrently
    runCommand('npm', ['run', 'dev'], backendDir, 'BACKEND-SERVER');
    runCommand('npm', ['run', 'dev'], frontendDir, 'FRONTEND-SERVER');

    console.log('\nServers are starting up! Please wait a moment...');
    console.log('Frontend will be available at: http://localhost:3000');
    console.log('Backend API running at: http://localhost:5000\n');
    console.log('Press Ctrl+C to stop both servers.');

  } catch (error) {
    console.error('Failed to start application:', error);
  }
};

startApp();
