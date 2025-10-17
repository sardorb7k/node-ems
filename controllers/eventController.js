const { Event, User, Profile, Comment } = require("../models");
const { v4: uuidv4 } = require("uuid");

exports.showEvents = async (req, res) => {
  const userId = req.session.user.id;

  const events = await Event.findAll({
    include: [
      {
        model: User,
        as: "organizer",
        include: [{ model: Profile, as: "profile" }],
      },
      {
        model: User,
        as: "participants",
        where: { id: userId },
        required: false,
      },
    ],
    order: [["created_at", "DESC"]],
  });

  const eventsWithFlag = events.map((event) => {
    const plainEvent = event.get({ plain: true });
    return {
      ...plainEvent,
      isRegistered: plainEvent.participants.length > 0,
    };
  });

  res.render("events/index", {
    title: "Events",
    events: eventsWithFlag,
    currentUser: req.session.user,
  });
};

exports.showCreate = (req, res) => {
  res.render("events/create", {
    title: "Create Event",
    currentUser: req.session.user,
  });
};

exports.create = async (req, res) => {
  const { name, description, date, location } = req.body;
  await Event.create({
    name,
    description,
    date,
    location,
    organizerId: req.session.user.id,
  });
  res.redirect("/events");
};

exports.showEdit = async (req, res) => {
  const event = await Event.findByPk(req.params.id);
  if (!event) return res.redirect("/events");

  res.render("events/edit", {
    title: "Edit Event",
    event,
    currentUser: req.session.user,
  });
};

exports.update = async (req, res) => {
  const { name, description, date, location } = req.body;
  await Event.update(
    { name, description, date, location },
    { where: { id: req.params.id } }
  );
  res.redirect("/events");
};

exports.delete = async (req, res) => {
  await Event.destroy({ where: { id: req.params.id } });
  res.redirect("/events");
};

exports.showEventDetails = async (req, res) => {
  const { id } = req.params;

  const event = await Event.findByPk(id, {
    include: [
      {
        model: User,
        as: "organizer",
        include: [{ model: Profile, as: "profile" }],
      },
      {
        model: Comment,
        as: "comments",
        include: [
          {
            model: User,
            as: "user",
            include: [{ model: Profile, as: "profile" }],
          },
        ],
      },
      {
        model: User,
        as: "participants",
        where: { id: req.session.user.id },
        required: false,
      },
    ],
    order: [[{ model: Comment, as: "comments" }, "createdAt", "DESC"]],
  });

  if (!event) return res.status(404).send("Event not found");

  event.isRegistered = event.participants.length > 0;

  res.render("events/details", {
    title: event.name,
    event,
    currentUser: req.session.user,
  });
};

exports.addComment = async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;

  await Comment.create({
    id: uuidv4(),
    eventId: id,
    userId: req.session.user.id,
    content,
  });

  res.redirect(`/events/${id}`);
};
