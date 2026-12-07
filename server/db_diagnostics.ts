import "reflect-metadata";
import sql from "mssql";

console.log("\n=== Starting SQL Server Connection Diagnostics ===\n");

async function tryTedious() {
  console.log("\n--- Testing connection with mssql (Tedious) ---");
  const config = {
    server: "SHIVAM-SINGH\\SQLEXPRESS01",
    port: 1433,
    database: "portfolio",
    user: "sa",
    password: "Shareplus_123",
    options: {
      encrypt: false,
      trustServerCertificate: true,
    },
  };

  try {
    console.log("Attempting connection with config:", JSON.stringify(config, null, 2));
    const pool = await sql.connect(config);
    console.log("[SUCCESS] Connected using mssql (Tedious)");
    const result = await pool.request().query('SELECT @@VERSION as version');
    console.log("SQL Server Version:", result.recordset[0].version);
    await pool.close();
    return true;
  } catch (err: any) {
    console.error("[FAIL] mssql (Tedious) connection error:", err.message);
    if (err.code) console.error("Error code:", err.code);
    if (err.stack) console.error("Stack trace:", err.stack);
    return false;
  }
}

async function tryMsnodesqlv8() {
  console.log("\n--- Testing connection with msnodesqlv8 (native Windows) ---");
  try {
    require("msnodesqlv8");
    console.log("msnodesqlv8 module loaded successfully");
  } catch (err) {
    console.log("[SKIP] msnodesqlv8 not installed. Installing...");
    try {
      await new Promise((resolve, reject) => {
        const { exec } = require("child_process");
        exec("npm install msnodesqlv8", (error: Error | null, stdout: string) => {
          if (error) {
            console.error("Installation error:", error);
            reject(error);
            return;
          }
          console.log("Installation output:", stdout);
          resolve(stdout);
        });
      });
      console.log("msnodesqlv8 installed successfully");
    } catch (installErr) {
      console.error("Failed to install msnodesqlv8:", installErr);
      return false;
    }
  }

  const config = {
    server: "SHIVAM-SINGH\\SQLEXPRESS01",
    database: "portfolio",
    options: {
      trustedConnection: true,
      trustServerCertificate: true,
      encrypt: false,
    },
    driver: "msnodesqlv8"
  };

  try {
    console.log("Attempting connection with config:", JSON.stringify(config, null, 2));
    const pool = await sql.connect(config);
    console.log("[SUCCESS] Connected using msnodesqlv8");
    const result = await pool.request().query('SELECT @@VERSION as version');
    console.log("SQL Server Version:", result.recordset[0].version);
    await pool.close();
    return true;
  } catch (err: any) {
    console.error("[FAIL] msnodesqlv8 connection error:", err.message);
    if (err.code) console.error("Error code:", err.code);
    if (err.stack) console.error("Stack trace:", err.stack);
    return false;
  }
}

(async () => {
  try {
    console.log("\nTesting SQL Server connectivity...");
    let anySuccess = false;
    
    console.log("\nStep 1: Testing SQL Server service status...");
    try {
      const { exec } = require("child_process");
      await new Promise((resolve, reject) => {
        exec("sc query MSSQL$SQLEXPRESS01", (error: Error | null, stdout: string) => {
          if (error) {
            console.error("Error checking SQL Server service:", error);
            reject(error);
            return;
          }
          console.log("SQL Server service status:", stdout);
          resolve(stdout);
        });
      });
    } catch (err) {
      console.error("Failed to check SQL Server service status:", err);
    }

    console.log("\nStep 2: Testing TCP connectivity...");
    try {
      const net = require("net");
      const socket = new net.Socket();
      await new Promise((resolve, reject) => {
        socket.connect(1433, "SHIVAM-SINGH", () => {
          console.log("TCP connection successful");
          socket.end();
          resolve(true);
        });
        socket.on("error", (err: Error) => {
          console.error("TCP connection failed:", err);
          reject(err);
        });
      });
    } catch (err) {
      console.error("TCP test failed:", err);
    }

    console.log("\nStep 3: Testing database connections...");
    anySuccess = (await tryTedious()) || anySuccess;
    anySuccess = (await tryMsnodesqlv8()) || anySuccess;

    if (!anySuccess) {
      console.log("\n[RESULT] No connection method succeeded.\n");
      console.log("Troubleshooting steps:");
      console.log("1. Verify SQL Server is running:");
      console.log("   - Open Services (services.msc)");
      console.log("   - Check 'SQL Server (SQLEXPRESS01)' is Running");
      console.log("\n2. Verify TCP/IP is enabled:");
      console.log("   - Open SQL Server Configuration Manager");
      console.log("   - SQL Server Network Configuration > Protocols");
      console.log("   - Enable TCP/IP");
      console.log("\n3. Verify SQL Server Browser is running:");
      console.log("   - Check 'SQL Server Browser' service is Running");
      console.log("\n4. Check Windows Firewall:");
      console.log("   - Allow SQL Server through firewall");
      console.log("   - Default ports: 1433 (TCP) and 1434 (UDP)");
      console.log("\n5. Verify Authentication:");
      console.log("   - SQL Server authentication is enabled");
      console.log("   - 'sa' account is enabled");
      console.log("   - Password is correct");
    } else {
      console.log("\n[RESULT] At least one connection method succeeded!\n");
    }
  } catch (err) {
    console.error("\nUnexpected error in diagnostic script:", err);
  }
})();