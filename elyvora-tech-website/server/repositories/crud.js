import pool from "../config/db.js";
import {
  toJsonValue,
  toBoolInt,
  toNumberOrNull,
  parseRowJson,
  slugify,
  cleanField,
} from "../utils/normalize.js";

// One generic repository per content module. The per-module config
// (repositories/configs/*) declares the table, the writable columns and
// how each value is converted, so no module needs its own SQL code.
export function createRepository(config) {
  const table = `\`${config.table}\``;
  const jsonFields = new Set(config.jsonFields || []);
  const boolFields = new Set(config.booleanFields || []);
  const numFields = new Set(config.numberFields || []);

  function convert(field, value) {
    if (jsonFields.has(field)) return toJsonValue(value);
    if (boolFields.has(field)) return toBoolInt(value);
    if (numFields.has(field)) return toNumberOrNull(value);
    return value === undefined ? undefined : value;
  }

  function buildData(body, isNew) {
    const data = {};
    for (const field of config.columns) {
      if (body[field] !== undefined) data[field] = convert(field, body[field]);
    }
    // A supplied slug is normalised the same way a derived one is,
    // and plain text values are trimmed/control-stripped once here.
    if (typeof data.slug === "string" && data.slug) data.slug = slugify(data.slug);
    for (const field of Object.keys(data)) {
      if (typeof data[field] === "string" && !jsonFields.has(field)) {
        data[field] = cleanField(data[field]);
      }
    }
    if (isNew) {
      for (const [field, value] of Object.entries(config.defaults || {})) {
        if (data[field] === undefined || data[field] === "") data[field] = value;
      }
    }
    config.derive?.(data, body, isNew);
    for (const field of Object.keys(data)) {
      if (data[field] === undefined) delete data[field];
    }
    return data;
  }

  const normalize = (row) => {
    const normalized = parseRowJson({ ...row }, config.jsonFields || []);
    for (const field of config.privateFields || []) {
      if (field === "resume_data") normalized.has_resume = Boolean(normalized[field]?.length);
      delete normalized[field];
    }
    return normalized;
  };

  async function list(q = "") {
    const search = String(q || "").trim().slice(0, 100);
    if (search && config.searchColumns?.length) {
      // Escape LIKE wildcards so % and _ in the search text match
      // literally instead of widening the search.
      const escaped = search.replace(/[\\%_]/g, (ch) => `\\${ch}`);
      const like = `%${escaped}%`;
      const where = config.searchColumns.map((c) => `\`${c}\` LIKE ?`).join(" OR ");
      const [rows] = await pool.query(
        `SELECT * FROM ${table} WHERE ${where} ORDER BY ${config.orderBy} LIMIT 5000`,
        config.searchColumns.map(() => like)
      );
      return rows.map(normalize);
    }
    const [rows] = await pool.query(`SELECT * FROM ${table} ORDER BY ${config.orderBy} LIMIT 5000`);
    return rows.map(normalize);
  }

  async function getById(id) {
    const [rows] = await pool.query(`SELECT * FROM ${table} WHERE id = ?`, [id]);
    return rows.length ? normalize(rows[0]) : null;
  }

  async function insert(data) {
    const columns = Object.keys(data);
    const sql = `INSERT INTO ${table} (${columns.map((c) => `\`${c}\``).join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`;
    const [result] = await pool.execute(sql, columns.map((c) => data[c]));
    return getById(result.insertId);
  }

  async function create(body) {
    const data = buildData(body, true);
    try {
      return await insert(data);
    } catch (error) {
      // Slugs are unique; a duplicate gets a short suffix instead of a 500.
      if (error.code === "ER_DUP_ENTRY" && data.slug) {
        data.slug = `${data.slug}-${Math.random().toString(36).slice(2, 6)}`;
        return insert(data);
      }
      throw error;
    }
  }

  async function update(id, body) {
    const data = buildData(body, false);
    const existing = await getById(id);
    if (!existing) return null;
    if (!Object.keys(data).length) return existing;
    const columns = Object.keys(data);
    const sql = `UPDATE ${table} SET ${columns.map((c) => `\`${c}\` = ?`).join(", ")} WHERE id = ?`;
    try {
      await pool.execute(sql, [...columns.map((c) => data[c]), id]);
    } catch (error) {
      if (error.code === "ER_DUP_ENTRY" && data.slug) {
        data.slug = `${data.slug}-${Math.random().toString(36).slice(2, 6)}`;
        await pool.execute(sql, [...columns.map((c) => data[c]), id]);
      } else {
        throw error;
      }
    }
    return getById(id);
  }

  async function remove(id) {
    const [result] = await pool.execute(`DELETE FROM ${table} WHERE id = ?`, [id]);
    return result.affectedRows > 0;
  }

  return { list, getById, create, update, remove, config };
}
