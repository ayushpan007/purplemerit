'use strict';

module.exports = (sequelize, DataTypes) => {
    const Project = sequelize.define(
        'Project',
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },

            name: {
                type: DataTypes.STRING,
                allowNull: false,
            },

            owner_id: {
                type: DataTypes.UUID,
                allowNull: false,
            },
        },
        {
            tableName: 'projects',
            underscored: true,
            timestamps: true,
        }
    );

    Project.associate = (models) => {
        Project.belongsTo(models.User, {
            foreignKey: 'owner_id',
            as: 'owner',
        });
    };

    return Project;
};
