import { login, changePassword, requestPasswordReset, resetPassword, getMe, updateAvatar, updateProfile } from "../services/auth.service.js";
import { cleanField } from "../utils/normalize.js";

export async function loginHandler(req, res, next) {
  try {
    const email = cleanField(req.body?.email);
    const password = String(req.body?.password || "");
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    const result = await login(email, password);
    if (!result) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    return res.json({ success: true, token: result.token, admin: result.admin });
  } catch (error) {
    return next(error);
  }
}

export async function changePasswordHandler(req, res, next) {
  try {
    const email = String(req.body?.email || "");
    const currentPassword = String(req.body?.currentPassword || "");
    const newPassword = String(req.body?.newPassword || "");
    if (!email || !currentPassword || !newPassword) {
      return res.status(400).json({ error: "Email, current password and new password are required" });
    }
    const result = await changePassword(req.admin.id, email, currentPassword, newPassword);
    return res.json(result);
  } catch (error) {
    return next(error);
  }
}

export async function forgotPasswordHandler(req, res, next) {
  try {
    const email = cleanField(req.body?.email);
    if (!email) return res.status(400).json({ error: "Email is required" });
    return res.json(await requestPasswordReset(email));
  } catch (error) {
    return next(error);
  }
}

export async function resetPasswordHandler(req, res, next) {
  try {
    const token = String(req.body?.token || "");
    const newPassword = String(req.body?.newPassword || "");
    if (!token || !newPassword) {
      return res.status(400).json({ error: "Reset token and new password are required" });
    }
    return res.json(await resetPassword(token, newPassword));
  } catch (error) {
    return next(error);
  }
}

export async function meHandler(req, res, next) {
  try {
    const me = await getMe(req.admin.id);
    if (!me) return res.status(404).json({ error: "Admin not found" });
    return res.json(me);
  } catch (error) {
    return next(error);
  }
}

export async function avatarHandler(req, res, next) {
  try {
    return res.json(await updateAvatar(req.admin.id, req.body?.avatar));
  } catch (error) {
    return next(error);
  }
}

export async function profileHandler(req, res, next) {
  try {
    return res.json(await updateProfile(req.admin.id, req.body || {}));
  } catch (error) {
    return next(error);
  }
}
