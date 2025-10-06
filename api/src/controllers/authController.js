const { response } = require("express");
const { getConnection } = require("../database");
const { generateJWT } = require("../helpers/jwt");

const loginUser = async (req, res = response) => {
  const db = getConnection();
  const foundUser = db.data.users.find((user) => user.email === req.body.email);
  if (!foundUser) return res.sendStatus(404);
  if (foundUser.password !== req.body.password) {
    return res.status(400).json({
      ok: false,
      msg: "Email or password incorrect!!!",
    });
  }

  // GENBERATE JWT
  const token = await generateJWT(foundUser.id, foundUser.name.first);

  res.json({
    ok: true,
    guid: foundUser.guid,
    token,
  });
};

const renewToken = async (req, res = response) => {
  const { guid, name } = req.body;

  // GENERATE TOKEN
  const token = await generateJWT(guid, name);

  res.json({
    ok: true,
    guid,
    name,
    token,
  });
};

module.exports = { loginUser, renewToken };
