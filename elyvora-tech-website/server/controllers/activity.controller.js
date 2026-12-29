import {listActivity, alertsFeed, markAlertRead, markAllAlertsRead } from "../services/activity.service.js";

function wrap(fn) {
  return async (req, res, next) => {
    try {
      res.json(await fn(req));
    } catch (error) {
      next(error);
    }
  };
}

export const getActivity = wrap((req) => listActivity({ adminName: req.query.admin || "", module: req.query.module || "", limit: req.query.limit }));
export const getAlerts = wrap((req) => alertsFeed(req.admin.id));
export const readAlert = wrap((req) => markAlertRead(req.params.id));
export const readAllAlerts = wrap((req) => markAllAlertsRead(req.admin.id));
