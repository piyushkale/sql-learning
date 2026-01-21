const db = require("../utils/db-connection");

//Add query

const addEntries = (req, res) => {
  const { name, email } = req.body;
  const insertQuery = `insert into students(name,email) values(?,?)`;
  db.execute(insertQuery, [name, email], (err) => {
    if (err) {
      console.log(err.message);
      return res.status(500).send(err.message);
    }
    console.log("Value has been inserted");
    res.status(200).send(`value has been added with name ${name}`);
  });
};

//Update Query

const updateEntries = (req, res) => {
  const { name, email } = req.body;
  const { id } = req.params;

  const updateQuery = `update students set name=?,email=? where id=?`;
  db.execute(updateQuery, [name, email, id], (err, result) => {
    if (err) {
      console.log(err.message);
      return res.status(500).send(err.message);
    }
    if (result.affectedRows === 0) {
      return res.status(404).send("Student not found");
    }
    console.log("Entry updated");
    res.status(200).send(`value has been updated for ${id} ${name}`);
  });
};

//Delete query

const deleteEntries = (req, res) => {
  console.log("DELETE API HIT");

  const { id } = req.params;
  const deleteQuery = `delete from students where id=?`;

  db.execute(deleteQuery, [id], (err, result) => {
    if (err) {
      console.log(err);

      return res.status(500).send(err.message);
    }

    if (result.affectedRows === 0) {
      console.log("No user found with id ", id);
      return res.status(404).send(`No user found with id ${id}`);
    }

    res.status(200).send("user deleted");
  });
};

module.exports = {
  addEntries,
  updateEntries,
  deleteEntries,
};
