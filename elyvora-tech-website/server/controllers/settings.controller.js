import { getSettings, updateSettings } from "../services/settings.service.js";
import { logActivity } from "../utils/activity.js";

function wrap(fn) {
  return async (req, res, next) => {
    try {
      res.json(await fn(req));
    } catch (error) {
      next(error);
    }
  };
}

export const readSettings = wrap(() => getSettings());
export const readAdminSettings = wrap(() => getSettings({ admin: true }));
export const saveSettings = wrap(async (req) => {
  const saved = await updateSettings(req.body || {});
  await logActivity({ adminId: req.admin?.id, adminName: req.admin?.email, action: "update", module: "settings", detail: "Updated the site settings" });
  return saved;
});
