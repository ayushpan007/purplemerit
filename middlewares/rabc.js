const { ProjectMember, Role } = require('../models');

const requireAnyRole = (allowedRoles = []) => {
    return async (req, res, next) => {
        try {
            const userId = req.user.id;
            const projectId = req.params.projectId;

            if (!projectId) {
                return res.status(400).json({ message: 'Project ID is required' });
            }

            const membership = await ProjectMember.findOne({
                where: {
                    user_id: userId,
                    project_id: projectId,
                },
                include: [
                    {
                        model: Role,
                        attributes: ['code'],
                    },
                ],
            });

            if (!membership) {
                return res.status(403).json({ message: 'Access denied' });
            }

            const userRole = membership.Role.code;

            if (!allowedRoles.includes(userRole)) {
                return res.status(403).json({ message: 'Insufficient permissions' });
            }

            // Attach role for downstream use
            req.projectRole = userRole;

            next();
        } catch (err) {
            console.error('RBAC error:', err);
            return res.status(500).json({ message: 'Authorization failed' });
        }
    };
};

// Convenience wrappers
const requireOwner = requireAnyRole(['OWNER']);
const requireCollaborator = requireAnyRole(['OWNER', 'COLLABORATOR']);

module.exports = {
    requireAnyRole,
    requireOwner,
    requireCollaborator,
};
