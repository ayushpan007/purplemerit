'use strict';

module.exports = (sequelize, DataTypes) => {
    const Role = sequelize.define(
        'Role',
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },

            code: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true,
            },

            description: {
                type: DataTypes.STRING,
            },
        },
        {
            tableName: 'roles',
            underscored: true,
            timestamps: true,
        }
    );

    Role.associate = (models) => {
        Role.hasMany(models.ProjectMember, {
            foreignKey: 'role_id',
        });
    };

    return Role;
};
