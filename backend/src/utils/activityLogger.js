const ActivityLog = require('../models/ActivityLog');

const logActivity = async ({
    userId,
    role,
    action,
    module,
    targetId = null,
    targetType = null,
    description,
    status = 'success',
    req = null,
    metadata = null
}) => {
    try {
        await ActivityLog.create({
            user_id: userId,
            role,
            action,
            module,
            target_id: targetId,
            target_type: targetType,
            description,
            status,
            ip_address: req?.ip || null,
            user_agent: req?.headers['user-agent'] || null,
            metadata
        });
    } catch (error) {
        console.error('logActivity error:', error.message);
    }
};

module.exports = logActivity;