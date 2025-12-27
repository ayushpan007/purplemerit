const { Project, ProjectMember, Role, User } = require('../models');
const { projectQueue } = require('../queues/project');
const { getIO } = require('../sockets');

const createProject = async (req, res) => {
    try {
        const { name } = req.body;
        const userId = req.user.id;

        if (!name) {
            return res.status(400).json({ message: 'Project name is required' });
        }

        const project = await Project.create({
            name,
            owner_id: userId,
        });

        const ownerRole = await Role.findOne({ where: { code: 'OWNER' } });
        if (!ownerRole) {
            return res.status(500).json({ message: 'OWNER role not configured' });
        }

        await ProjectMember.create({
            user_id: userId,
            project_id: project.id,
            role_id: ownerRole.id,
        });

        await projectQueue.add('PROJECT_CREATED', {
            projectId: project.id,
            ownerId: userId,
            name: project.name,
        });

        const io = getIO();
        io.to(`project:${project.id}`).emit('PROJECT_CREATED', {
            projectId: project.id,
            name: project.name,
        });

        return res.status(201).json({
            message: 'Project created successfully',
            project,
        });
    } catch (err) {
        console.error('Create project error:', err);
        return res.status(500).json({ message: 'Failed to create project' });
    }
};

const getProject = async (req, res) => {
    try {
        const { projectId } = req.params;

        const project = await Project.findByPk(projectId, {
            include: [
                {
                    model: ProjectMember,
                    include: [
                        {
                            model: User,
                            attributes: ['id', 'email'],
                        },
                        {
                            model: Role,
                            attributes: ['code'],
                        },
                    ],
                },
            ],
        });

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        return res.json(project);
    } catch (err) {
        console.error('Get project error:', err);
        return res.status(500).json({ message: 'Failed to fetch project' });
    }
};

const inviteUser = async (req, res) => {
    try {
        const { projectId } = req.params;
        const { email, roleCode } = req.body;

        if (!email || !roleCode) {
            return res.status(400).json({ message: 'Email and role are required' });
        }

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const role = await Role.findOne({ where: { code: roleCode } });
        if (!role) {
            return res.status(400).json({ message: 'Invalid role' });
        }

        await ProjectMember.create({
            user_id: user.id,
            project_id: projectId,
            role_id: role.id,
        });

        const io = getIO();
        io.to(`project:${projectId}`).emit('USER_INVITED', {
            projectId,
            email: user.email,
            role: role.code,
        });

        return res.json({ message: 'User invited successfully' });
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'User already a member' });
        }

        console.error('Invite user error:', err);
        return res.status(500).json({ message: 'Failed to invite user' });
    }
};


const updateProject = async (req, res) => {
    try {
        const { projectId } = req.params;
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Project name is required' });
        }

        const project = await Project.findByPk(projectId);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        project.name = name;
        await project.save();

        const io = getIO();
        io.to(`project:${projectId}`).emit('PROJECT_UPDATED', {
            projectId,
            name: project.name,
        });

        return res.json({
            message: 'Project updated successfully',
            project,
        });
    } catch (err) {
        console.error('Update project error:', err);
        return res.status(500).json({ message: 'Failed to update project' });
    }
};

module.exports = {
    createProject,
    getProject,
    inviteUser,
    updateProject
};