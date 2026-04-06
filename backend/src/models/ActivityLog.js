const db = require('../config/db');

const ActivityLog = {
    create: async ({
        user_id,
        role,
        action,
        module,
        target_id = null,
        target_type = null,
        description,
        status = 'success',
        ip_address = null,
        user_agent = null,
        metadata = null
    }) => {
        const sql = `
            INSERT INTO activity_logs
            (
                user_id,
                \`role\`,
                \`action\`,
                \`module\`,
                target_id,
                target_type,
                description,
                \`status\`,
                ip_address,
                user_agent,
                metadata
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const [result] = await db.query(sql, [
            user_id,
            role,
            action,
            module,
            target_id,
            target_type,
            description,
            status,
            ip_address,
            user_agent,
            metadata ? JSON.stringify(metadata) : null
        ]);

        return result.insertId;
    },

    getAllLogs: async ({
        page = 1,
        limit = 10,
        role = null,
        action = null,
        module = null,
        status = null,
        userId = null,
        fromDate = null,
        toDate = null
    }) => {
        const offset = (Number(page) - 1) * Number(limit);
        const conditions = [];
        const params = [];

        if (role) {
            conditions.push('\`role\` = ?');
            params.push(role);
        }

        if (action) {
            conditions.push('\`action\` = ?');
            params.push(action);
        }

        if (module) {
            conditions.push('\`module\` = ?');
            params.push(module);
        }

        if (status) {
            conditions.push('\`status\` = ?');
            params.push(status);
        }

        if (userId) {
            conditions.push('user_id = ?');
            params.push(userId);
        }

        if (fromDate) {
            conditions.push('created_at >= ?');
            params.push(fromDate);
        }

        if (toDate) {
            conditions.push('created_at <= ?');
            params.push(toDate);
        }

        const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

        const countSql = `
            SELECT COUNT(*) AS total
            FROM activity_logs
            ${whereClause}
        `;

        const dataSql = `
            SELECT *
            FROM activity_logs
            ${whereClause}
            ORDER BY created_at DESC
            LIMIT ? OFFSET ?
        `;

        const [countRows] = await db.query(countSql, params);
        const total = countRows[0]?.total || 0;

        const [rows] = await db.query(dataSql, [...params, Number(limit), offset]);

        const logs = rows.map((log) => ({
            ...log,
            metadata: parseMetadata(log.metadata)
        }));

        return {
            total,
            page: Number(page),
            limit: Number(limit),
            totalPages: Math.ceil(total / Number(limit)),
            logs
        };
    },

    getSellerLogs: async ({
        sellerId,
        page = 1,
        limit = 10,
        action = null,
        module = null,
        status = null,
        fromDate = null,
        toDate = null
    }) => {
        const offset = (Number(page) - 1) * Number(limit);
        const conditions = ['user_id = ?'];
        const params = [sellerId];

        if (action) {
            conditions.push('\`action\` = ?');
            params.push(action);
        }

        if (module) {
            conditions.push('\`module\` = ?');
            params.push(module);
        }

        if (status) {
            conditions.push('\`status\` = ?');
            params.push(status);
        }

        if (fromDate) {
            conditions.push('created_at >= ?');
            params.push(fromDate);
        }

        if (toDate) {
            conditions.push('created_at <= ?');
            params.push(toDate);
        }

        const whereClause = `WHERE ${conditions.join(' AND ')}`;

        const countSql = `
            SELECT COUNT(*) AS total
            FROM activity_logs
            ${whereClause}
        `;

        const dataSql = `
            SELECT *
            FROM activity_logs
            ${whereClause}
            ORDER BY created_at DESC
            LIMIT ? OFFSET ?
        `;

        const [countRows] = await db.query(countSql, params);
        const total = countRows[0]?.total || 0;

        const [rows] = await db.query(dataSql, [...params, Number(limit), offset]);

        const logs = rows.map((log) => ({
            ...log,
            metadata: parseMetadata(log.metadata)
        }));

        return {
            total,
            page: Number(page),
            limit: Number(limit),
            totalPages: Math.ceil(total / Number(limit)),
            logs
        };
    },

    getLogById: async (id) => {
        const sql = `
            SELECT *
            FROM activity_logs
            WHERE id = ?
            LIMIT 1
        `;

        const [rows] = await db.query(sql, [id]);

        if (!rows.length) return null;

        return {
            ...rows[0],
            metadata: parseMetadata(rows[0].metadata)
        };
    }
};

function parseMetadata(metadata) {
    if (!metadata) return null;
    if (typeof metadata === 'object') return metadata;

    try {
        return JSON.parse(metadata);
    } catch (error) {
        return metadata;
    }
}

module.exports = ActivityLog;