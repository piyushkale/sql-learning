const express = require("express");
const mysql = require("mysql2");
const app = express();

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "######",
  database: "busbooking",
});

connection.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("Connection has been created");

  // sql queries for user,bus,booking,payment table!


  // users table
  const userTable = `create table users(
    id int auto_increment primary key,
    name varchar(20),
    email varchar(20)
    );`;

  connection.execute(userTable, (err) => {
    if (err) {
      console.log(err);
    //   connection.end();
      return;
    }
    console.log('USER Table created')
  });

  //buses table
  const busesTable = `create table buses(
    id int auto_increment primary key,
    busNumber varchar(10),
    totalSeats int,
    availableSeats int
    );`;

  connection.execute(busesTable, (err) => {
    if (err) {
      console.log(err);
    //   connection.end();
      return;
    }
    console.log('Buses Table created')
  });

  //bookings table
    const bookingsTable = `create table booking(
    id int auto_increment primary key,
    seatNumber varchar(5)
    );`;

  connection.execute(bookingsTable, (err) => {
    if (err) {
      console.log(err);
    //   connection.end();
      return;
    }
    console.log('bookings Table created')
  });

  //payments table
    const paymentsTable = `create table payments(
    id int auto_increment primary key,
    amountPaid int,
    paymentStatus varchar(5)
    );`;

  connection.execute(paymentsTable, (err) => {
    if (err) {
      console.log(err);
      return;
    }
    console.log('payments Table created')
});
connection.end();

});

app.get("/", (req, res) => {
  res.send("<h1>Creating database for bus booking app.</h1>");
});

app.listen(3000, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("Server is running");
});
