'use strict';

const crypto = require('crypto');

module.exports = {
  async up(queryInterface) {
    const roles = [
      {
        id: crypto.randomUUID(),
        code: 'OWNER',
        description: 'Project owner with full access',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: crypto.randomUUID(),
        code: 'COLLABORATOR',
        description: 'Can modify project content',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: crypto.randomUUID(),
        code: 'VIEWER',
        description: 'Read-only access',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ];

    for (const role of roles) {
      const [existing] = await queryInterface.sequelize.query(
        `SELECT id FROM roles WHERE code = :code`,
        {
          replacements: { code: role.code },
          type: queryInterface.sequelize.QueryTypes.SELECT,
        }
      );

      if (!existing) {
        await queryInterface.bulkInsert('roles', [role]);
      }
    }
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('roles', {
      code: ['OWNER', 'COLLABORATOR', 'VIEWER'],
    });
  },
};
