import { listAdmins, createAdmin, updateAdmin, deleteAdmin } from "../services/admins.service.js";

function wrap(fn) {
  return async (req, res, next) => {
    try {
      res.json(await fn(req));
    } catch (error) {
      next(error);
    }
  };
}

export const getAdmins = wrap(() => listAdmins());
export const addAdmin = wrap((req) => createAdmin(req.body || {}, req.admin));
export const editAdmin = wrap((req) => updateAdmin(req.params.id, req.body || {}, req.admin));
export const removeAdmin = wrap((req) => deleteAdmin(req.params.id, req.admin));
