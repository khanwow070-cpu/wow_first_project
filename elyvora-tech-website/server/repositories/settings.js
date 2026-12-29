import pool from "../config/db.js";

// Settings live in a single row (id 1). The seed creates it on first run;
// this fallback keeps the API working even if the row was deleted.
export async function findSettings() {
  const [rows] = await pool.query("SELECT * FROM settings WHERE id = 1");
  return rows[0] || null;
}

export async function saveSettings(data) {
  await pool.execute(
    `INSERT INTO settings (id, site_name, contact_email, phone, address, linkedin_url, github_url, facebook_url, instagram_url, x_url, timezone, currency, notify_messages, notify_quotes, notify_applications)
     VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       site_name = VALUES(site_name), contact_email = VALUES(contact_email),
       phone = VALUES(phone), address = VALUES(address),
       linkedin_url = VALUES(linkedin_url), github_url = VALUES(github_url),
       facebook_url = VALUES(facebook_url), instagram_url = VALUES(instagram_url),
       x_url = VALUES(x_url),
       timezone = VALUES(timezone), currency = VALUES(currency),
       notify_messages = VALUES(notify_messages), notify_quotes = VALUES(notify_quotes),
       notify_applications = VALUES(notify_applications)`,
    [
      data.site_name, data.contact_email, data.phone, data.address,
      data.linkedin_url, data.github_url, data.facebook_url, data.instagram_url, data.x_url,
      data.timezone, data.currency,
      data.notify_messages, data.notify_quotes, data.notify_applications,
    ]
  );
  return findSettings();
}
