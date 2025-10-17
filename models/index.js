const sequelize = require("../config/db");
const UserModel = require("./user");
const ProfileModel = require("./profile");
const EventModel = require("./event");
const RegistrationModel = require("./registration");
const CommentModel = require("./comment"); // ✅

const User = UserModel(sequelize);
const Profile = ProfileModel(sequelize);
const Event = EventModel(sequelize);
const Registration = RegistrationModel(sequelize);
const Comment = CommentModel(sequelize); // ✅

/* Associations */
User.hasOne(Profile, {
  foreignKey: "userId",
  as: "profile",
  onDelete: "CASCADE",
});
Profile.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasMany(Event, {
  foreignKey: "organizerId",
  as: "events",
  onDelete: "CASCADE",
});
Event.belongsTo(User, { foreignKey: "organizerId", as: "organizer" });

// Registration associations
User.belongsToMany(Event, {
  through: Registration,
  foreignKey: "userId",
  as: "registeredEvents",
});
Event.belongsToMany(User, {
  through: Registration,
  foreignKey: "eventId",
  as: "participants",
});

Registration.belongsTo(User, { foreignKey: "userId", as: "user" });
Registration.belongsTo(Event, { foreignKey: "eventId", as: "event" });

// Event -> Comment
Event.hasMany(Comment, {
  foreignKey: "eventId",
  as: "comments",
  onDelete: "CASCADE",
});
Comment.belongsTo(Event, { foreignKey: "eventId", as: "event" });

// User -> Comment
User.hasMany(Comment, {
  foreignKey: "userId",
  as: "comments",
  onDelete: "CASCADE",
});
Comment.belongsTo(User, { foreignKey: "userId", as: "user" });

module.exports = {
  sequelize,
  User,
  Profile,
  Event,
  Registration,
  Comment, // ✅ export Comment
};
