const { response } = require("express");
const { v4 } = require("uuid");
const { getConnection } = require("../database");

const getUsers = (req, res = response) => {
  const db = getConnection();
  res.json(db.data.users);
};

const createUsers = (req, res = response) => {
  const newUser = {
    guid: v4(),
    isActive: true,
    ...req.body,
  };

  try {
    const db = getConnection();
    db.data.users.push(newUser);
    db.write();
    res.send(newUser);
  } catch (error) {
    return res.status(500).send({ message: error.message });
  }
};

const updateUsers = async (req, res = response) => {
  const db = getConnection();
  const foundUser = db.data.users.find((u) => u.guid === req.params.guid);
  if (!foundUser) return res.sendStatus(404);

  Object.keys(req.body).forEach((key) => {
    if (key !== "guid" || key !== "_id") {
      foundUser[key] = req.body[key];
    }
  });

  db.data.users.map((u) => (u.guid === req.params.guid ? foundUser : u));
  await db.write();
  res.send(foundUser);
};

const deleteUsers = async (req, res = response) => {
  const db = getConnection();
  const foundUser = db.data.users.find((u) => u.guid === req.params.guid);
  if (!foundUser) return res.sendStatus(404);

  const newUsers = db.data.users.filter((u) => u.guid !== req.params.guid);
  db.data.users = newUsers;
  await db.write();

  res.json(foundUser);
};

const getUserById = (req, res = response) => {
  const db = getConnection();
  const foundUser = db.data.users.find((user) => user.guid === req.params.guid);
  if (!foundUser) return res.sendStatus(404);
  res.json(foundUser);
};

module.exports = {
  getUsers,
  getUserById,
  createUsers,
  updateUsers,
  deleteUsers,
};
