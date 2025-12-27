
'use strict';

module.exports = (sequelize, DataTypes) => {
    const ProjectMember = sequelize.define(
        'ProjectMember',
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },

            user_id: {
                type: DataTypes.UUID,
                allowNull: false,
            },

            project_id: {
                type: DataTypes.UUID,
                allowNull: false,
            },

            role_id: {
                type: DataTypes.UUID,
                allowNull: false,
            },
        },
        {
            tableName: 'project_members',
            underscored: true,
            timestamps: true,
        }
    );

    ProjectMember.associate = (models) => {
        ProjectMember.belongsTo(models.User, {
            foreignKey: 'user_id',
        });

        ProjectMember.belongsTo(models.Project, {
            foreignKey: 'project_id',
        });

        ProjectMember.belongsTo(models.Role, {
            foreignKey: 'role_id',
        });
    };

    return ProjectMember;
};
