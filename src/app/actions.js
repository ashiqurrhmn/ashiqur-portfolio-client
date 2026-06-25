"use server";

export async function verifyDashboardPin(pin) {
  // Check the submitted pin against the environment variable
  const correctPin = process.env.DASHBOARD_PIN;
  
  if (!correctPin) {
    console.error("DASHBOARD_PIN is not set in environment variables");
    return false;
  }
  
  if (pin === correctPin) {
    return true;
  }

  return false;
}
