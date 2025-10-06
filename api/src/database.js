const { JSONFilePreset } = require("lowdb/node");
let db;

const dbConnection = async () => {
  const defaultData = { users: [] };
  db = await JSONFilePreset("../data/users.json", defaultData);

  // MAKE SURE IF DATA EXISTS DONT WRITE & WE DONT REPLACE,
  //  WE ADD
  await db.read();
  db.data || { users: [] };
};

const getConnection = () => db;

module.exports = { dbConnection, getConnection };
