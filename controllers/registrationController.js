const { Registration, Event } = require("../models");

exports.registerEvent = async (req, res) => {
  try {
    const { id } = req.params; // event ID
    const userId = req.session.user.id;

    const exists = await Registration.findOne({
      where: { eventId: id, userId },
    });
    if (exists) return res.redirect("/events");

    await Registration.create({ eventId: id, userId });
    res.redirect("/events");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

exports.unregisterEvent = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const eventId = req.params.id;

    // Delete the registration
    await Registration.destroy({
      where: {
        userId,
        eventId,
      },
    });

    res.redirect("back");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

exports.showRegistrations = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const registrations = await Registration.findAll({
      where: { userId },
      include: [{ model: Event, as: "event" }],
    });
    res.render("registrations", { registrations });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
