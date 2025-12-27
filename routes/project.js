const { createProject, getProject, inviteUser, updateProject } = require('../controller/project');
const { requireAuth } = require('../middlewares/auth');
const { requireAnyRole, requireOwner } = require('../middlewares/rabc');
module.exports = (router) => {
    router.post('/projects', requireAuth, createProject);
    router.get('/projects/:projectId', requireAuth, requireAnyRole(['OWNER', 'COLLABORATOR', 'VIEWER']), getProject);
    router.post('/projects/:projectId/invite', requireAuth, requireOwner, inviteUser);
    router.patch('/projects/:projectId', requireAuth, requireAnyRole(['OWNER', 'COLLABORATOR']), updateProject);
}