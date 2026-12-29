import {
  summary,
  recent,
  chart,
  activity,
  notifications,
  markNotificationRead,
  markAllNotificationsRead,
} from "../services/dashboard.service.js";

function wrap(fn) {
  return async (req, res, next) => {
    try {
      res.json(await fn(req));
    } catch (error) {
      next(error);
    }
  };
}

export const getSummary = wrap(() => summary());
export const getRecent = wrap(() => recent());
export const getChart = wrap((req) => chart(req.query.days));
export const getActivity = wrap(() => activity());
export const getNotifications = wrap((req) => notifications(req.admin));
export const readNotification = wrap((req) => markNotificationRead(req.params.id, req.admin));
export const readAllNotifications = wrap((req) => markAllNotificationsRead(req.admin));
