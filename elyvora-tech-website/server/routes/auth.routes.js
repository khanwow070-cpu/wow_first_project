import { Router } from "express";
import { loginHandler, changePasswordHandler, forgotPasswordHandler, resetPasswordHandler, meHandler, avatarHandler, profileHandler } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { rateLimit, emailKey } from "../middleware/rateLimit.js";

const router = Router();

const MIN = 60_000;

// Failed sign-ins are limited per source address and per targeted
// account; successful sign-ins never count, so a busy shared network
// (university/hostel NAT) is not locked out by legitimate use.
const loginIpLimit = rateLimit({
  windowMs: 15 * MIN,
  max: 60,
  countWhen: (status) => status === 401,
  message: "Too many failed sign-in attempts. Please wait 15 minutes and try again.",
});
const loginAccountLimit = rateLimit({
  windowMs: 15 * MIN,
  max: 10,
  key: emailKey,
  countWhen: (status) => status === 401,
  message: "Too many failed sign-in attempts for this account. Please wait 15 minutes and try again.",
});
// Password-reset mail must not become a spam cannon aimed at an inbox.
const forgotIpLimit = rateLimit({
  windowMs: 15 * MIN,
  max: 20,
  message: "Too many password reset requests. Please wait 15 minutes and try again.",
});
const forgotAccountLimit = rateLimit({
  windowMs: 60 * MIN,
  max: 5,
  key: emailKey,
  message: "Too many password reset requests for this email. Please wait and try again later.",
});
const resetLimit = rateLimit({
  windowMs: 15 * MIN,
  max: 20,
  message: "Too many password reset attempts. Please wait 15 minutes and try again.",
});

router.post("/login", loginIpLimit, loginAccountLimit, loginHandler);
router.post("/forgot", forgotIpLimit, forgotAccountLimit, forgotPasswordHandler);
router.post("/reset", resetLimit, resetPasswordHandler);
router.put("/password", requireAuth, changePasswordHandler);
router.get("/me", requireAuth, meHandler);
router.put("/avatar", requireAuth, avatarHandler);
router.put("/profile", requireAuth, profileHandler);

export default router;
